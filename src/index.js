import daysManifest from "./days-manifest.js";

const STATS_KEY = "stats:tts";
const MAX_TTS_LENGTH = 800;
const CACHE_ORIGIN = "https://tts-cache.internal";

function parseBool(val, fallback) {
  if (val === undefined || val === null || val === "") return fallback;
  return String(val).toLowerCase() === "true";
}

function parseNum(val, fallback) {
  if (val === undefined || val === null || val === "") return fallback;
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

function getTtsConfig(env) {
  return {
    apiKey: String(env.OPENROUTER_API_KEY || "").trim(),
    model: String(env.TTS_MODEL || "elevenlabs/eleven-v4").trim(),
    voice: String(env.TTS_VOICE || "DEZHhPbmb8LVZmWufkCh").trim(),
    stability: parseNum(env.TTS_STABILITY, 0.3),
    similarityBoost: parseNum(env.TTS_SIMILARITY_BOOST, 0.78),
    style: parseNum(env.TTS_STYLE, 0.55),
    useSpeakerBoost: parseBool(env.TTS_USE_SPEAKER_BOOST, true),
    langCode: String(env.TTS_LANGUAGE_CODE || "de").trim(),
    useEmotionTags: parseBool(env.TTS_USE_EMOTION_TAGS, true),
  };
}

async function sha256Hex(input) {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function timingSafeStringEqual(a, b) {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(String(a))),
    crypto.subtle.digest("SHA-256", enc.encode(String(b))),
  ]);
  const ua = new Uint8Array(ha);
  const ub = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < ua.length; i++) {
    diff |= ua[i] ^ ub[i];
  }
  return diff === 0;
}

async function checkBasicAuth(request, env) {
  const expectedPass = String(env.AUTH_PASSWORD || "");
  if (!expectedPass) return null; // Auth disabled when AUTH_PASSWORD is not configured

  const expectedUser = String(env.AUTH_USER || "manulyori");
  const authHeader = request.headers.get("Authorization") || "";
  if (authHeader.startsWith("Basic ")) {
    try {
      const decoded = atob(authHeader.slice(6).trim());
      const colonIdx = decoded.indexOf(":");
      if (colonIdx >= 0) {
        const user = decoded.slice(0, colonIdx);
        const pass = decoded.slice(colonIdx + 1);
        const [userOk, passOk] = await Promise.all([
          timingSafeStringEqual(user, expectedUser),
          timingSafeStringEqual(pass, expectedPass),
        ]);
        if (userOk && passOk) return null;
      }
    } catch {
      // Fall through to 401
    }
  }

  return new Response("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Deutsch B2 Bootcamp", charset="UTF-8"',
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export function prepareTextForSpeech(rawText, cfg) {
  let text = String(rawText ?? "").trim();
  text = text.replace(/^[A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC\u00DF]+:\s+/, "");
  if (!text) return "";

  const isV4 = cfg.model.toLowerCase().includes("eleven-v4");
  const wordCount = text.split(/\s+/).length;
  if (isV4 && cfg.useEmotionTags && wordCount >= 3 && !text.startsWith("[")) {
    if (text.includes("?")) text = `[curiously] ${text}`;
    else if (text.includes("!")) text = `[cheerfully] ${text}`;
    else text = `[warmly] ${text}`;
  }
  return text;
}

function buildAudioResponse(audioBuffer, request, cacheStatus) {
  const total = audioBuffer.byteLength;
  const headOnly = request.method === "HEAD";
  const headers = new Headers({
    "Content-Type": "audio/mpeg",
    "Accept-Ranges": "bytes",
    "Cache-Control": "private, max-age=31536000, immutable",
    "X-TTS-Cache": cacheStatus,
    "X-Content-Type-Options": "nosniff",
  });

  const rangeHeader = request.headers.get("Range");
  if (rangeHeader && rangeHeader.startsWith("bytes=")) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
    if (match) {
      let start;
      let end;
      if (match[1] === "" && match[2] !== "") {
        const suffixLen = Number.parseInt(match[2], 10);
        start = Math.max(0, total - suffixLen);
        end = total - 1;
      } else {
        start = match[1] === "" ? 0 : Number.parseInt(match[1], 10);
        end = match[2] === "" ? total - 1 : Math.min(total - 1, Number.parseInt(match[2], 10));
      }

      if (Number.isFinite(start) && Number.isFinite(end) && start >= 0 && start <= end && end < total) {
        const len = end - start + 1;
        headers.set("Content-Range", `bytes ${start}-${end}/${total}`);
        headers.set("Content-Length", String(len));
        return new Response(headOnly ? null : audioBuffer.slice(start, end + 1), {
          status: 206,
          headers,
        });
      }

      headers.set("Content-Range", `bytes */${total}`);
      return new Response(null, { status: 416, headers });
    }
  }

  headers.set("Content-Length", String(total));
  return new Response(headOnly ? null : audioBuffer, {
    status: 200,
    headers,
  });
}

async function readStats(env) {
  if (!env.TTS_CACHE) {
    return { cachedCount: 0, totalChars: 0, totalCostUsd: 0 };
  }
  try {
    const raw = await env.TTS_CACHE.get(STATS_KEY, "json");
    if (raw && typeof raw === "object") {
      return {
        cachedCount: Number(raw.cachedCount || 0),
        totalChars: Number(raw.totalChars || 0),
        totalCostUsd: Number(raw.totalCostUsd || 0),
      };
    }
  } catch {
    // Ignore malformed stats
  }
  return { cachedCount: 0, totalChars: 0, totalCostUsd: 0 };
}

async function recordTtsUsage(env, charCount, model) {
  if (!env.TTS_CACHE) return;
  const pricePerM = model.toLowerCase().includes("flash") ? 40.0 : 80.0;
  const stats = await readStats(env);
  stats.cachedCount += 1;
  stats.totalChars += charCount;
  stats.totalCostUsd = Number((stats.totalCostUsd + (charCount / 1_000_000) * pricePerM).toFixed(6));
  await env.TTS_CACHE.put(STATS_KEY, JSON.stringify(stats));
}

async function fetchFromOpenRouter(inputText, cfg) {
  const payload = {
    model: cfg.model,
    input: inputText,
    voice: cfg.voice,
    response_format: "mp3",
    provider: {
      options: {
        language_code: cfg.langCode,
        stability: Number(cfg.stability.toFixed(2)),
        similarity_boost: Number(cfg.similarityBoost.toFixed(2)),
        style: Number(cfg.style.toFixed(2)),
        use_speaker_boost: cfg.useSpeakerBoost,
      },
    },
  };

  const upstream = await fetch("https://openrouter.ai/api/v1/audio/speech", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${cfg.apiKey}`,
      "X-Title": "Deutsch B2 60-Day Bootcamp",
    },
    body: JSON.stringify(payload),
  });

  if (!upstream.ok) {
    const errText = await upstream.text().catch(() => "");
    throw new Error(errText || `HTTP ${upstream.status}`);
  }

  return await upstream.arrayBuffer();
}

async function handleDaysList() {
  return new Response(JSON.stringify(daysManifest), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

async function handleTtsStatus(env) {
  const cfg = getTtsConfig(env);
  const stats = await readStats(env);
  const body = {
    ok: true,
    model: cfg.model,
    voice: cfg.voice,
    stability: Number(cfg.stability.toFixed(2)),
    style: Number(cfg.style.toFixed(2)),
    emotionTags: cfg.useEmotionTags,
    cacheBackend: env.TTS_CACHE ? "kv" : "edge-cache",
    cachedCount: stats.cachedCount,
    totalChars: stats.totalChars,
    totalCostUsd: Number(stats.totalCostUsd.toFixed(4)),
  };
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

async function handleTts(request, env, ctx) {
  const cfg = getTtsConfig(env);
  const url = new URL(request.url);
  let rawText = null;

  if (request.method === "GET" || request.method === "HEAD") {
    rawText = url.searchParams.get("text");
  } else if (request.method === "POST") {
    try {
      const json = await request.json();
      rawText = typeof json?.text === "string" ? json.text : null;
    } catch {
      return new Response("Invalid JSON body", { status: 400 });
    }
  } else {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const prepared = prepareTextForSpeech(rawText, cfg);
  if (!prepared) {
    return new Response("Missing text", { status: 400 });
  }
  if (prepared.length > MAX_TTS_LENGTH) {
    return new Response("Text too long", {
      status: 400,
      headers: { "X-Content-Type-Options": "nosniff" },
    });
  }

  const cacheSeed = `${cfg.model}|${cfg.voice}|${cfg.stability.toFixed(2)}|${cfg.style.toFixed(2)}|${cfg.useEmotionTags ? "1" : "0"}|${prepared}`;
  const hash = await sha256Hex(cacheSeed);
  const edgeCache = typeof caches !== "undefined" ? caches.default : null;
  const edgeCacheKey = new Request(`${CACHE_ORIGIN}/tts/${hash}.mp3`, { method: "GET" });

  // L1: Cloudflare Edge Cache
  if (edgeCache) {
    const edgeHit = await edgeCache.match(edgeCacheKey);
    if (edgeHit) {
      const buf = await edgeHit.arrayBuffer();
      return buildAudioResponse(buf, request, "HIT-EDGE");
    }
  }

  // L2: Cloudflare Workers KV (permanent store when TTS_CACHE is bound)
  if (env.TTS_CACHE) {
    const kvBuf = await env.TTS_CACHE.get(`tts:${hash}`, "arrayBuffer");
    if (kvBuf) {
      if (edgeCache) {
        const edgeResp = new Response(kvBuf.slice(0), {
          headers: {
            "Content-Type": "audio/mpeg",
            "Cache-Control": "public, max-age=31536000, immutable",
          },
        });
        ctx.waitUntil(edgeCache.put(edgeCacheKey, edgeResp));
      }
      return buildAudioResponse(kvBuf, request, "HIT-KV");
    }
  }

  // Cache MISS -> generate via OpenRouter
  if (!cfg.apiKey) {
    return new Response("Server OpenRouter API key missing", { status: 500 });
  }

  let audioBuffer;
  try {
    audioBuffer = await fetchFromOpenRouter(prepared, cfg);
  } catch (err) {
    console.error("TTS upstream error:", err);
    return new Response("TTS generation failed", {
      status: 502,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  // Populate L1 + L2 caches asynchronously so audio playback starts immediately
  const writeTasks = [];
  if (edgeCache) {
    const edgeResp = new Response(audioBuffer.slice(0), {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
    writeTasks.push(edgeCache.put(edgeCacheKey, edgeResp));
  }
  if (env.TTS_CACHE) {
    writeTasks.push(env.TTS_CACHE.put(`tts:${hash}`, audioBuffer.slice(0)));
    writeTasks.push(recordTtsUsage(env, prepared.length, cfg.model));
  }
  if (writeTasks.length > 0) {
    ctx.waitUntil(Promise.allSettled(writeTasks));
  }

  return buildAudioResponse(audioBuffer, request, "MISS");
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;

    // Redirect / and /german -> /german/ so relative asset & API paths resolve cleanly
    if (pathname === "/" || pathname === "/german") {
      url.pathname = "/german/";
      return Response.redirect(url.toString(), 302);
    }

    // Protect everything under /german/* when AUTH_PASSWORD secret is configured
    if (pathname.startsWith("/german/")) {
      const authError = await checkBasicAuth(request, env);
      if (authError) return authError;

      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204 });
      }

      if (pathname === "/german/api/days") {
        return handleDaysList();
      }
      if (pathname === "/german/api/tts/status") {
        return handleTtsStatus(env);
      }
      if (pathname === "/german/api/tts") {
        return handleTts(request, env, ctx);
      }
    }

    // Serve static files from ./public
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not Found", { status: 404 });
  },
};
