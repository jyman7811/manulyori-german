import daysManifest from "./days-manifest.js";

const STATS_KEY = "stats:tts";
const MAX_TTS_LENGTH = 800;
const CACHE_ORIGIN = "https://tts-cache.internal";

// Zero-knowledge D1 Sync constraints
const MAX_SYNC_BODY_BYTES = 131072; // 128 KB hard cap enforced BEFORE JSON parse
const MAX_CIPHERTEXT_LEN = 100000; // 100 KB Base64 ciphertext cap
const SYNC_TTL_MS = 180 * 24 * 60 * 60 * 1000; // 180 days auto-expiration
const HEX64_RE = /^[a-f0-9]{64}$/;
const IV_B64_RE = /^[A-Za-z0-9+/]{16}$/; // Exact 12-byte AES-GCM IV in Base64
const CIPHERTEXT_B64_RE = /^[A-Za-z0-9+/]+={0,2}$/; // Linear-time, zero backtracking

const SQL_CREATE_SYNC_TABLE =
  "CREATE TABLE IF NOT EXISTS sync_slots (" +
  "slot_id TEXT PRIMARY KEY, " +
  "write_token_hash TEXT NOT NULL, " +
  "iv TEXT NOT NULL, " +
  "ciphertext TEXT NOT NULL, " +
  "updated_at INTEGER NOT NULL, " +
  "expires_at INTEGER NOT NULL)";

const SQL_SELECT_SYNC =
  "SELECT iv, ciphertext, updated_at, expires_at FROM sync_slots WHERE slot_id = ? AND write_token_hash = ?";

const SQL_UPSERT_SYNC =
  "INSERT INTO sync_slots (slot_id, write_token_hash, iv, ciphertext, updated_at, expires_at) " +
  "VALUES (?, ?, ?, ?, ?, ?) " +
  "ON CONFLICT(slot_id) DO UPDATE SET " +
  "iv = excluded.iv, " +
  "ciphertext = excluded.ciphertext, " +
  "updated_at = excluded.updated_at, " +
  "expires_at = excluded.expires_at " +
  "WHERE sync_slots.write_token_hash = excluded.write_token_hash " +
  "AND (? IS NULL OR sync_slots.updated_at = ?)";

const SQL_DELETE_SYNC =
  "DELETE FROM sync_slots WHERE slot_id = ? AND write_token_hash = ?";

function parseBool(val, fallback) {
  if (val === undefined || val === null || val === "") return fallback;
  return String(val).toLowerCase() === "true";
}

function parseNum(val, fallback) {
  if (val === undefined || val === null || val === "") return fallback;
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

function isHex64(val) {
  return typeof val === "string" && val.length === 64 && HEX64_RE.test(val);
}

function isValidIv(val) {
  return typeof val === "string" && val.length === 16 && IV_B64_RE.test(val);
}

function isValidCiphertext(val) {
  return (
    typeof val === "string" &&
    val.length >= 24 &&
    val.length <= MAX_CIPHERTEXT_LEN &&
    val.length % 4 === 0 &&
    CIPHERTEXT_B64_RE.test(val)
  );
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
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
  return jsonResponse(daysManifest, 200);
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
    syncEnabled: Boolean(env.SYNC_DB),
    cachedCount: stats.cachedCount,
    totalChars: stats.totalChars,
    totalCostUsd: Number(stats.totalCostUsd.toFixed(4)),
  };
  return jsonResponse(body, 200);
}

async function handleTts(request, env, ctx) {
  const cfg = getTtsConfig(env);
  const url = new URL(request.url);
  let rawText = null;

  if (request.method === "GET" || request.method === "HEAD") {
    rawText = url.searchParams.get("text");
  } else if (request.method === "POST") {
    const parsed = await readLimitedJson(request, 8192);
    if (!parsed.ok) return parsed.response;
    rawText = typeof parsed.data?.text === "string" ? parsed.data.text : null;
  } else {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: { "X-Content-Type-Options": "nosniff" },
    });
  }

  const prepared = prepareTextForSpeech(rawText, cfg);
  if (!prepared) {
    return new Response("Missing text", {
      status: 400,
      headers: { "X-Content-Type-Options": "nosniff" },
    });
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
    return new Response("Server OpenRouter API key missing", {
      status: 500,
      headers: { "X-Content-Type-Options": "nosniff" },
    });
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

// ---- Hardened Pre-Parse Streamed JSON Body Reader ----
async function readLimitedJson(request, maxBytes) {
  const clHeader = request.headers.get("Content-Length");
  if (clHeader !== null) {
    const declaredLen = Number(clHeader);
    if (!Number.isFinite(declaredLen) || declaredLen < 0) {
      return { ok: false, response: jsonResponse({ error: "Invalid Content-Length" }, 400) };
    }
    if (declaredLen > maxBytes) {
      return { ok: false, response: jsonResponse({ error: "Payload too large" }, 413) };
    }
  }

  if (!request.body) {
    return { ok: false, response: jsonResponse({ error: "Empty body" }, 400) };
  }

  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        try {
          await reader.cancel();
        } catch {}
        return { ok: false, response: jsonResponse({ error: "Payload too large" }, 413) };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, response: jsonResponse({ error: "Failed to read body" }, 400) };
  }

  const combined = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(combined);
    const data = JSON.parse(text);
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { ok: false, response: jsonResponse({ error: "Expected JSON object" }, 400) };
    }
    return { ok: true, data };
  } catch {
    return { ok: false, response: jsonResponse({ error: "Invalid JSON" }, 400) };
  }
}

// Zero steady-state overhead: runs CREATE TABLE only if a fresh DB hasn't been migrated yet
async function runSyncDb(env, opFn) {
  try {
    return await opFn();
  } catch (err) {
    const msg = String(err?.message || err || "");
    if (/no such table:\s*sync_slots/i.test(msg)) {
      await env.SYNC_DB.prepare(SQL_CREATE_SYNC_TABLE).run();
      return await opFn();
    }
    throw err;
  }
}

// ---- Zero-Knowledge D1 Sync API (/german/api/sync/:slotId) ----
async function handleSync(request, env, ctx, slotId) {
  if (!env.SYNC_DB) {
    return jsonResponse({ error: "Sync storage not configured" }, 503);
  }

  // Strict type + 64-hex validation before touching D1
  if (!isHex64(slotId)) {
    return jsonResponse({ error: "Invalid slot ID" }, 400);
  }

  const authToken = request.headers.get("X-Sync-Auth");
  if (!isHex64(authToken)) {
    return jsonResponse({ error: "Missing or invalid sync auth header" }, 401);
  }

  // Server re-hashes authToken before storing/querying so raw token never hits D1
  const writeTokenHash = await sha256Hex(`write-hash:${authToken}`);
  const method = request.method.toUpperCase();

  try {
    if (method === "GET") {
      const row = await runSyncDb(env, () =>
        env.SYNC_DB.prepare(SQL_SELECT_SYNC).bind(slotId, writeTokenHash).first()
      );
      if (!row) {
        return jsonResponse({ error: "Not found" }, 404);
      }
      if (Number(row.expires_at) < Date.now()) {
        ctx.waitUntil(
          env.SYNC_DB.prepare(SQL_DELETE_SYNC)
            .bind(slotId, writeTokenHash)
            .run()
            .catch(() => {})
        );
        return jsonResponse({ error: "Not found" }, 404);
      }
      return jsonResponse(
        {
          ok: true,
          iv: row.iv,
          ciphertext: row.ciphertext,
          updatedAt: Number(row.updated_at),
          expiresAt: Number(row.expires_at),
        },
        200
      );
    }

    if (method === "PUT") {
      const parsed = await readLimitedJson(request, MAX_SYNC_BODY_BYTES);
      if (!parsed.ok) return parsed.response;

      const { iv, ciphertext, expectedUpdatedAt } = parsed.data;
      if (!isValidIv(iv) || !isValidCiphertext(ciphertext)) {
        return jsonResponse({ error: "Invalid encrypted payload" }, 400);
      }

      let expectedTs = null;
      if (expectedUpdatedAt !== undefined && expectedUpdatedAt !== null) {
        if (
          typeof expectedUpdatedAt !== "number" ||
          !Number.isInteger(expectedUpdatedAt) ||
          expectedUpdatedAt < 0
        ) {
          return jsonResponse({ error: "Invalid expectedUpdatedAt" }, 400);
        }
        expectedTs = expectedUpdatedAt;
      }

      const now = expectedTs !== null ? Math.max(Date.now(), expectedTs + 1) : Date.now();
      const expiresAt = now + SYNC_TTL_MS;

      const result = await runSyncDb(env, () =>
        env.SYNC_DB.prepare(SQL_UPSERT_SYNC)
          .bind(slotId, writeTokenHash, iv, ciphertext, now, expiresAt, expectedTs, expectedTs)
          .run()
      );

      // If meta.changes === 0, distinguish auth mismatch (403) vs optimistic-lock conflict (409)
      const changes = Number(result?.meta?.changes ?? 0);
      if (changes === 0) {
        const latest = await runSyncDb(env, () =>
          env.SYNC_DB.prepare(SQL_SELECT_SYNC).bind(slotId, writeTokenHash).first()
        );
        if (!latest) {
          return jsonResponse({ error: "Forbidden" }, 403);
        }
        return jsonResponse(
          {
            error: "Conflict",
            iv: latest.iv,
            ciphertext: latest.ciphertext,
            updatedAt: Number(latest.updated_at),
            expiresAt: Number(latest.expires_at),
          },
          409
        );
      }

      return jsonResponse({ ok: true, updatedAt: now, expiresAt }, 200);
    }

    if (method === "DELETE") {
      const result = await runSyncDb(env, () =>
        env.SYNC_DB.prepare(SQL_DELETE_SYNC).bind(slotId, writeTokenHash).run()
      );
      const changes = Number(result?.meta?.changes ?? 0);
      if (changes === 0) {
        return jsonResponse({ error: "Not found" }, 404);
      }
      return jsonResponse({ ok: true, deleted: true }, 200);
    }

    return new Response("Method Not Allowed", {
      status: 405,
      headers: { "X-Content-Type-Options": "nosniff" },
    });
  } catch (err) {
    console.error("Sync DB error:", err);
    return jsonResponse({ error: "Sync service error" }, 500);
  }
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
      if (pathname.startsWith("/german/api/sync/")) {
        const slotId = pathname.slice("/german/api/sync/".length);
        return handleSync(request, env, ctx, slotId);
      }
    }

    // Serve static files from ./public
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not Found", { status: 404 });
  },
};
