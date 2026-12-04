// Edge response cache for non-live, zero-history Ask questions using the Cloudflare Cache API.
// Auto-invalidates when chat-corpus.json is rebuilt because the cache key includes corpus.meta.built.
import { loadCorpus, type Mode } from "./corpus";
import { facetsOf } from "./retrieve";
import { normalise } from "./text";

export const CACHE_TTL_SECONDS = 24 * 60 * 60;

export type EdgeCache = {
  match(key: Request): Promise<Response | undefined>;
  put(key: Request, value: Response): Promise<void>;
};

export function edgeCache(): EdgeCache | null {
  const store = (globalThis as { caches?: { default?: EdgeCache } }).caches;
  return store?.default ?? null;
}

export function isCacheable(input: { question: string; historyLength: number; isEval: boolean; forceRoute?: string }): boolean {
  if (input.isEval || input.forceRoute || input.historyLength > 0) return false;
  if (facetsOf(input.question).live) return false;
  return normalise(input.question).length >= 3;
}

export function chatCacheKey(origin: string, mode: Mode, question: string): Request {
  const built = loadCorpus().meta.built;
  const q = encodeURIComponent(normalise(question));
  return new Request(`${origin}/api/ttc-pulse/chat?v=${built}&m=${mode}&q=${q}`, { method: "GET" });
}

// Inspects a completed SSE transcript and returns true only for clean, grounded "ok" answers.
export function isCleanSse(sseText: string): boolean {
  if (!sseText.includes("event: done\n")) return false;
  if (sseText.includes("event: error\n")) return false;
  const doneMatch = /event: done\ndata: (.+)\n/.exec(sseText);
  if (!doneMatch) return false;
  try {
    const done = JSON.parse(doneMatch[1]) as { outcome?: string; ungroundedNumbers?: number; route?: string };
    return done.outcome === "ok" && (done.ungroundedNumbers ?? 0) === 0 && done.route !== "none";
  } catch {
    return false;
  }
}

export function cachedSseResponse(sseText: string, ttlSeconds = CACHE_TTL_SECONDS): Response {
  return new Response(sseText, {
    status: 200,
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": `public, max-age=${ttlSeconds}`,
      "x-ttc-chat-cache": "HIT"
    }
  });
}

// Tees an SSE ReadableStream: forwards chunks immediately to the caller while buffering text for edge caching.
export function teeForCache(
  stream: ReadableStream<Uint8Array>,
  onComplete: (sseText: string) => Promise<void> | void
): ReadableStream<Uint8Array> {
  const [toClient, toBuffer] = stream.tee();
  (async () => {
    const reader = toBuffer.getReader();
    const decoder = new TextDecoder();
    let full = "";
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        full += decoder.decode(value, { stream: true });
      }
      full += decoder.decode();
      if (isCleanSse(full)) await onComplete(full);
    } catch {
      // Cache write is best-effort.
    } finally {
      reader.releaseLock();
    }
  })();
  return toClient;
}
