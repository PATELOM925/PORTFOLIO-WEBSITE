import assert from "node:assert/strict";
import test from "node:test";
import { chatCacheKey, isCacheable, isCleanSse, teeForCache } from "./cache";

test("isCacheable allows normal zero-history questions and skips live, history, and eval", () => {
  assert.equal(isCacheable({ question: "Which bus route has the most delays?", historyLength: 0, isEval: false }), true);
  assert.equal(isCacheable({ question: "Are there any subway alerts right now?", historyLength: 0, isEval: false }), false);
  assert.equal(isCacheable({ question: "And for 52?", historyLength: 2, isEval: false }), false);
  assert.equal(isCacheable({ question: "Which bus route has the most delays?", historyLength: 0, isEval: true }), false);
  assert.equal(isCacheable({ question: "Which bus route has the most delays?", historyLength: 0, isEval: false, forceRoute: "haiku" }), false);
});

test("chatCacheKey normalizes question casing and punctuation and includes corpus build", () => {
  const a = chatCacheKey("https://iampatelom.com", "bus", "Which bus route has the most delays?");
  const b = chatCacheKey("https://iampatelom.com", "bus", "  which BUS route has the most delays  ");
  assert.equal(a.url, b.url);
  assert.match(a.url, /v=[a-f0-9]+&m=bus&q=/);
});

test("isCleanSse accepts only ok grounded non-index SSE streams", () => {
  const ok = 'event: delta\ndata: {"text":"Route 32"}\n\nevent: done\ndata: {"outcome":"ok","ungroundedNumbers":0,"route":"haiku"}\n\n';
  const ungrounded = 'event: done\ndata: {"outcome":"ok","ungroundedNumbers":2,"route":"haiku"}\n\n';
  const errored = 'event: error\ndata: {"code":"unavailable"}\n\nevent: done\ndata: {"outcome":"ok","ungroundedNumbers":0,"route":"haiku"}\n\n';
  const index = 'event: done\ndata: {"outcome":"ok","ungroundedNumbers":0,"route":"none"}\n\n';
  assert.equal(isCleanSse(ok), true);
  assert.equal(isCleanSse(ungrounded), false);
  assert.equal(isCleanSse(errored), false);
  assert.equal(isCleanSse(index), false);
});

test("teeForCache forwards all chunks and calls onComplete for clean SSE", async () => {
  const encoder = new TextEncoder();
  const payload = 'event: delta\ndata: {"text":"Hi"}\n\nevent: done\ndata: {"outcome":"ok","ungroundedNumbers":0,"route":"luna"}\n\n';
  const src = new ReadableStream<Uint8Array>({
    start(c) {
      c.enqueue(encoder.encode(payload));
      c.close();
    }
  });
  let saved = "";
  const clientStream = teeForCache(src, (text) => {
    saved = text;
  });
  const text = await new Response(clientStream).text();
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(text, payload);
  assert.equal(saved, payload);
});
