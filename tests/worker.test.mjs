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

function createMockD1() {
  const rows = new Map();
  return {
    _rows: rows,
    prepare(sql) {
      let args = [];
      return {
        bind(...params) {
          args = params;
          return this;
        },
        async first() {
          if (sql.startsWith("SELECT")) {
            const [slotId, writeTokenHash] = args;
            const row = rows.get(slotId);
            if (!row || row.write_token_hash !== writeTokenHash) return null;
            return { ...row };
          }
          return null;
        },
        async run() {
          if (sql.startsWith("CREATE TABLE")) {
            return { success: true, meta: { changes: 0 } };
          }
          if (sql.startsWith("INSERT INTO sync_slots")) {
            const [slotId, writeTokenHash, iv, ciphertext, updatedAt, expiresAt, expectedTs] = args;
            const existing = rows.get(slotId);
            if (!existing) {
              rows.set(slotId, {
                slot_id: slotId,
                write_token_hash: writeTokenHash,
                iv,
                ciphertext,
                updated_at: updatedAt,
                expires_at: expiresAt,
              });
              return { success: true, meta: { changes: 1 } };
            }
            // Enforce WHERE sync_slots.write_token_hash = excluded.write_token_hash
            // AND (? IS NULL OR sync_slots.updated_at = ?)
            if (existing.write_token_hash !== writeTokenHash) {
              return { success: true, meta: { changes: 0 } };
            }
            if (expectedTs !== null && expectedTs !== undefined && existing.updated_at !== expectedTs) {
              return { success: true, meta: { changes: 0 } };
            }
            rows.set(slotId, {
              ...existing,
              iv,
              ciphertext,
              updated_at: updatedAt,
              expires_at: expiresAt,
            });
            return { success: true, meta: { changes: 1 } };
          }
          if (sql.startsWith("DELETE FROM sync_slots")) {
            const [slotId, writeTokenHash] = args;
            const existing = rows.get(slotId);
            if (!existing || existing.write_token_hash !== writeTokenHash) {
              return { success: true, meta: { changes: 0 } };
            }
            rows.delete(slotId);
            return { success: true, meta: { changes: 1 } };
          }
          return { success: true, meta: { changes: 0 } };
        },
      };
    },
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
  assert.equal(body.days.length, 28);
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

test("/german/api/sync supports PUT/GET/DELETE and blocks slot hijacking with 403", async () => {
  const db = createMockD1();
  const ctx = createMockCtx();
  const env = createBaseEnv({ SYNC_DB: db });

  const slotId = "a".repeat(64);
  const ownerAuth = "1".repeat(64);
  const attackerAuth = "2".repeat(64);
  const validIv = "ABCDEFGHIJKLMNOP"; // 16-char Base64 (12 bytes)
  const validCt1 = "QUJDREVGR0hJSktMTU5PUFFSU1RVVldY"; // 32-char Base64
  const validCt2 = "WVlZWVlZWVlZWVlZWVlZWVlZWVlZWVk="; // 32-char Base64

  // 1. Owner creates slot -> 200
  const put1 = await worker.fetch(
    new Request(`https://manulyori.xyz/german/api/sync/${slotId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Sync-Auth": ownerAuth },
      body: JSON.stringify({ iv: validIv, ciphertext: validCt1 }),
    }),
    env,
    ctx
  );
  assert.equal(put1.status, 200);

  // 2. Attacker with same slotId but different auth token tries to overwrite -> 403 Forbidden!
  const hijack = await worker.fetch(
    new Request(`https://manulyori.xyz/german/api/sync/${slotId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Sync-Auth": attackerAuth },
      body: JSON.stringify({ iv: validIv, ciphertext: validCt2 }),
    }),
    env,
    ctx
  );
  assert.equal(hijack.status, 403);

  // 3. Attacker GET -> 404 (no enumeration)
  const badGet = await worker.fetch(
    new Request(`https://manulyori.xyz/german/api/sync/${slotId}`, {
      method: "GET",
      headers: { "X-Sync-Auth": attackerAuth },
    }),
    env,
    ctx
  );
  assert.equal(badGet.status, 404);

  // 4. Owner GET still sees original untouched ciphertext!
  const okGet = await worker.fetch(
    new Request(`https://manulyori.xyz/german/api/sync/${slotId}`, {
      method: "GET",
      headers: { "X-Sync-Auth": ownerAuth },
    }),
    env,
    ctx
  );
  assert.equal(okGet.status, 200);
  const getJson = await okGet.json();
  assert.equal(getJson.ciphertext, validCt1);

  // 4b. Stale expectedUpdatedAt returns 409 Conflict with latest ciphertext (prevents cross-device overwrite)
  const stalePut = await worker.fetch(
    new Request(`https://manulyori.xyz/german/api/sync/${slotId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Sync-Auth": ownerAuth },
      body: JSON.stringify({ iv: validIv, ciphertext: validCt2, expectedUpdatedAt: getJson.updatedAt - 1 }),
    }),
    env,
    ctx
  );
  assert.equal(stalePut.status, 409);
  const conflictJson = await stalePut.json();
  assert.equal(conflictJson.ciphertext, validCt1);

  // 4c. Matching expectedUpdatedAt succeeds with 200 and strictly increases updatedAt
  const casPut = await worker.fetch(
    new Request(`https://manulyori.xyz/german/api/sync/${slotId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Sync-Auth": ownerAuth },
      body: JSON.stringify({ iv: validIv, ciphertext: validCt2, expectedUpdatedAt: getJson.updatedAt }),
    }),
    env,
    ctx
  );
  assert.equal(casPut.status, 200);
  const casJson = await casPut.json();
  assert.ok(casJson.updatedAt > getJson.updatedAt);

  // 5. Attacker DELETE -> 404 (cannot delete owner's slot)
  const badDel = await worker.fetch(
    new Request(`https://manulyori.xyz/german/api/sync/${slotId}`, {
      method: "DELETE",
      headers: { "X-Sync-Auth": attackerAuth },
    }),
    env,
    ctx
  );
  assert.equal(badDel.status, 404);

  // 6. Owner DELETE -> 200 and slot removed
  const okDel = await worker.fetch(
    new Request(`https://manulyori.xyz/german/api/sync/${slotId}`, {
      method: "DELETE",
      headers: { "X-Sync-Auth": ownerAuth },
    }),
    env,
    ctx
  );
  assert.equal(okDel.status, 200);
  assert.equal(db._rows.size, 0);
});

test("/german/api/sync rejects oversized payloads (413), JS array coercion (400), and invalid slotId (400)", async () => {
  const db = createMockD1();
  const ctx = createMockCtx();
  const env = createBaseEnv({ SYNC_DB: db });
  const slotId = "b".repeat(64);
  const auth = "3".repeat(64);

  // 1. SQLi-like slotId rejected before DB
  const sqli = await worker.fetch(
    new Request("https://manulyori.xyz/german/api/sync/'%20OR%201=1--", {
      method: "GET",
      headers: { "X-Sync-Auth": auth },
    }),
    env,
    ctx
  );
  assert.equal(sqli.status, 400);

  // 2. Array type coercion attack -> 400 (NOT 500)
  const coercion = await worker.fetch(
    new Request(`https://manulyori.xyz/german/api/sync/${slotId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Sync-Auth": auth },
      body: JSON.stringify({
        iv: ["ABCDEFGHIJKLMNOP"],
        ciphertext: ["QUJDREVGR0hJSktMTU5PUFFSU1RVVldY"],
      }),
    }),
    env,
    ctx
  );
  assert.equal(coercion.status, 400);

  // 3. Oversized body (> 128 KB) rejected pre-parse with 413
  const hugeBody = JSON.stringify({ iv: "ABCDEFGHIJKLMNOP", ciphertext: "A".repeat(140000) });
  const tooBig = await worker.fetch(
    new Request(`https://manulyori.xyz/german/api/sync/${slotId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Sync-Auth": auth },
      body: hugeBody,
    }),
    env,
    ctx
  );
  assert.equal(tooBig.status, 413);
});
