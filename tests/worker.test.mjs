import test from "node:test";
import assert from "node:assert/strict";
import worker, { prepareTextForSpeech } from "../src/index.js";

function createMockKV() {
  const store = new Map();
  return {
    async get(key, type) {
      if (!store.has(key)) return null;
      const val = store.get(key);
      if (type === "json") return JSON.parse(val);
      if (type === "arrayBuffer") return val.slice(0);
      return val;
    },
    async put(key, val) {
      store.set(key, val instanceof ArrayBuffer ? val.slice(0) : val);
    },
    _store: store,
  };
}

function createMockCtx() {
  const pending = [];
  return {
    waitUntil(p) {
      pending.push(Promise.resolve(p));
    },
    async flush() {
      await Promise.all(pending);
      pending.length = 0;
    },
  };
}

function createBaseEnv(extra = {}) {
  return {
    TTS_MODEL: "elevenlabs/eleven-v4",
    TTS_VOICE: "DEZHhPbmb8LVZmWufkCh",
    TTS_STABILITY: "0.30",
    TTS_SIMILARITY_BOOST: "0.78",
    TTS_STYLE: "0.55",
    TTS_USE_SPEAKER_BOOST: "true",
    TTS_LANGUAGE_CODE: "de",
    TTS_USE_EMOTION_TAGS: "true",
    AUTH_USER: "manulyori",
    ASSETS: {
      async fetch(req) {
        return new Response(`STATIC:${new URL(req.url).pathname}`, { status: 200 });
      },
    },
    ...extra,
  };
}

test("prepareTextForSpeech strips speaker prefix and applies v4 emotion tags", () => {
  const cfg = { model: "elevenlabs/eleven-v4", useEmotionTags: true };
  assert.equal(
    prepareTextForSpeech("Anna: Wie geht es dir heute?", cfg),
    "[curiously] Wie geht es dir heute?"
  );
  assert.equal(
    prepareTextForSpeech("Lukas: Das ist wunderbar!", cfg),
    "[cheerfully] Das ist wunderbar!"
  );
  assert.equal(
    prepareTextForSpeech("Ich lerne jeden Tag Deutsch.", cfg),
    "[warmly] Ich lerne jeden Tag Deutsch."
  );
  assert.equal(prepareTextForSpeech("Guten Morgen", cfg), "Guten Morgen");
});

test("/german redirects to /german/", async () => {
  const res = await worker.fetch(
    new Request("https://manulyori.xyz/german"),
    createBaseEnv(),
    createMockCtx()
  );
  assert.equal(res.status, 302);
  assert.equal(res.headers.get("Location"), "https://manulyori.xyz/german/");
});

test("Basic Auth protects /german/* when AUTH_PASSWORD is set", async () => {
  const env = createBaseEnv({ AUTH_PASSWORD: "secret-password" });
  const ctx = createMockCtx();

  const noAuth = await worker.fetch(new Request("https://manulyori.xyz/german/api/days"), env, ctx);
  assert.equal(noAuth.status, 401);

  const badAuth = await worker.fetch(
    new Request("https://manulyori.xyz/german/api/days", {
      headers: { Authorization: `Basic ${btoa("manulyori:wrong")}` },
    }),
    env,
    ctx
  );
  assert.equal(badAuth.status, 401);

  const okAuth = await worker.fetch(
    new Request("https://manulyori.xyz/german/api/days", {
      headers: { Authorization: `Basic ${btoa("manulyori:secret-password")}` },
    }),
    env,
    ctx
  );
  assert.equal(okAuth.status, 200);
  const body = await okAuth.json();
  assert.equal(body.days.length, 7);
  assert.deepEqual(body.days[0], { day: 1, file: "data/day01.js" });

  // Root path redirects to /german/ before auth check
  const rootRes = await worker.fetch(new Request("https://manulyori.xyz/"), env, ctx);
  assert.equal(rootRes.status, 302);
  assert.equal(rootRes.headers.get("Location"), "https://manulyori.xyz/german/");
});

test("/german/api/tts fetches OpenRouter on miss, caches in KV, and serves 206 Range", async () => {
  const kv = createMockKV();
  const ctx = createMockCtx();
  const env = createBaseEnv({ OPENROUTER_API_KEY: "test-key", TTS_CACHE: kv });
  const fakeMp3 = new Uint8Array([0x49, 0x44, 0x33, 0x04, 0x00, 0x01, 0x02, 0x03, 0x04, 0x05]);

  let upstreamCalls = 0;
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    upstreamCalls += 1;
    assert.equal(url, "https://openrouter.ai/api/v1/audio/speech");
    assert.equal(init.headers.Authorization, "Bearer test-key");
    return new Response(fakeMp3, { status: 200, headers: { "Content-Type": "audio/mpeg" } });
  };

  try {
    // 1. First request -> MISS
    const r1 = await worker.fetch(
      new Request("https://manulyori.xyz/german/api/tts?text=Wie%20geht%20es%20dir%3F"),
      env,
      ctx
    );
    assert.equal(r1.status, 200);
    assert.equal(r1.headers.get("X-TTS-Cache"), "MISS");
    assert.equal(r1.headers.get("Content-Type"), "audio/mpeg");
    assert.deepEqual(new Uint8Array(await r1.arrayBuffer()), fakeMp3);
    assert.equal(upstreamCalls, 1);

    await ctx.flush();

    // 2. Status reflects cached item and usage
    const statusRes = await worker.fetch(
      new Request("https://manulyori.xyz/german/api/tts/status"),
      env,
      ctx
    );
    const status = await statusRes.json();
    assert.equal(status.ok, true);
    assert.equal(status.cacheBackend, "kv");
    assert.equal(status.cachedCount, 1);
    assert.ok(status.totalChars > 0);

    // 3. Second request with Range header (iOS Safari style) -> HIT-KV + 206 Partial Content
    const r2 = await worker.fetch(
      new Request("https://manulyori.xyz/german/api/tts?text=Wie%20geht%20es%20dir%3F", {
        headers: { Range: "bytes=0-3" },
      }),
      env,
      ctx
    );
    assert.equal(r2.status, 206);
    assert.equal(r2.headers.get("X-TTS-Cache"), "HIT-KV");
    assert.equal(r2.headers.get("Content-Range"), "bytes 0-3/10");
    assert.equal(r2.headers.get("Content-Length"), "4");
    assert.deepEqual(new Uint8Array(await r2.arrayBuffer()), fakeMp3.slice(0, 4));
    assert.equal(upstreamCalls, 1);
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("/german/api/tts rejects text exceeding 800 characters", async () => {
  const env = createBaseEnv({ OPENROUTER_API_KEY: "test-key" });
  const ctx = createMockCtx();
  const longText = "a".repeat(801);
  const res = await worker.fetch(
    new Request(`https://manulyori.xyz/german/api/tts?text=${longText}`),
    env,
    ctx
  );
  assert.equal(res.status, 400);
  assert.equal(res.headers.get("X-Content-Type-Options"), "nosniff");
});

test("/german/api/tts masks upstream OpenRouter error details on 502", async () => {
  const env = createBaseEnv({ OPENROUTER_API_KEY: "test-key" });
  const ctx = createMockCtx();
  const origFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response("SECRET_INTERNAL_ACCOUNT_ERROR", { status: 402 });

  try {
    const res = await worker.fetch(
      new Request("https://manulyori.xyz/german/api/tts?text=Hallo%20Welt"),
      env,
      ctx
    );
    assert.equal(res.status, 502);
    const body = await res.text();
    assert.equal(body, "TTS generation failed");
    assert.ok(!body.includes("SECRET_INTERNAL_ACCOUNT_ERROR"));
  } finally {
    globalThis.fetch = origFetch;
  }
});