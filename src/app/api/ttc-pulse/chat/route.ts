import { answerStream, type ForcedRoute } from "@/lib/chat/answer";
import { cachedSseResponse, chatCacheKey, edgeCache, isCacheable, teeForCache } from "@/lib/chat/cache";
import { chatEnv, later, secret } from "@/lib/chat/cf";
import { MAX_BODY_BYTES, budgetProbe, checkLimits, dailyAllowed, escalationAllowed, isEvalRequest, validateBody, verifyTurnstile, visitorKey } from "@/lib/chat/guard";
import { loadLiveChunk } from "@/lib/chat/live-chunk";
import { writeAnswer } from "@/lib/chat/log";

export const dynamic = "force-dynamic";

const FORCED: ForcedRoute[] = ["none", "haiku", "luna", "sonnet", "sol", "nemotron", "probe-anthropic", "probe-openai"];
const noted = new Set<string>();
// One log line for each isolate when an optional part is not set.
function noteOnce(key: string) {
  if (noted.has(key)) return;
  noted.add(key);
  console.log(JSON.stringify({ chat: "config", [key.split("=")[0]]: key.split("=")[1] }));
}

const json = (status: number, code: string, message: string) =>
  new Response(JSON.stringify({ error: { code, message } }), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

export async function POST(request: Request) {
  // A browser on another site sends its own Origin. Only this site may use the chat from a browser.
  const from = request.headers.get("origin");
  if (from && from !== new URL(request.url).origin) return json(403, "origin", "This API is for TTC Pulse only.");
  const env = chatEnv();
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return json(400, "too_large", "The request is too large.");
  const checked = validateBody(await request.text());
  if (!checked.ok) return json(checked.status, checked.code, checked.message);
  const body = checked.body;

  const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const salt = secret("CHAT_SALT");
  if (!salt) noteOnce("salt=missing");
  const visitor = await visitorKey(ip, salt ?? "dev-salt");
  const isEval = isEvalRequest(request.headers.get("x-chat-eval"), secret("CHAT_EVAL_KEY"));

  if (isEval && request.headers.get("x-chat-eval-budget") === "probe") {
    return new Response(JSON.stringify(await budgetProbe(env)), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
  }

  const limits = await checkLimits(env, visitor, { skipVisitor: isEval });
  if (!limits.ok) return json(limits.status, limits.code, limits.message);

  if (!isEval) {
    const turnstile = await verifyTurnstile(body.turnstile, secret("TURNSTILE_SECRET"), ip);
    if (turnstile === "skipped") noteOnce("turnstile=skipped");
    if (turnstile === "failed") return json(403, "turnstile", "Verification failed. Reload the page.");
  }

  const forceHeader = request.headers.get("x-chat-eval-route") as ForcedRoute | null;
  const forceRoute = isEval && forceHeader && FORCED.includes(forceHeader) ? forceHeader : undefined;
  const origin = new URL(request.url).origin;

  const cache = edgeCache();
  const canCache = Boolean(cache && isCacheable({ question: body.question, historyLength: body.history.length, isEval, forceRoute }));
  const cacheKey = canCache ? chatCacheKey(origin, body.mode, body.question) : null;
  if (cache && cacheKey) {
    const hit = await cache.match(cacheKey);
    if (hit) {
      return new Response(hit.body, {
        status: 200,
        headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-store, no-transform", "x-accel-buffering": "no", "x-ttc-chat-cache": "HIT" }
      });
    }
  }

  let stream = answerStream(
    { requestId: crypto.randomUUID(), question: body.question, mode: body.mode, history: body.history, visitor, forceRoute, signal: request.signal },
    {
      keys: { anthropic: secret("ANTHROPIC_API_KEY"), openai: secret("OPENAI_API_KEY"), nvidia: secret("NVIDIA_API_KEY") },
      escalationAllowed: () => escalationAllowed(env, visitor),
      dailyAllowed: () => dailyAllowed(env, "answer"),
      loadLive: (mode) => loadLiveChunk(origin, mode),
      log: (entry) => writeAnswer(env, entry)
    }
  );
  if (cache && cacheKey) {
    stream = teeForCache(stream, (sseText) => {
      later(cache.put(cacheKey, cachedSseResponse(sseText)));
    });
  }
  return new Response(stream, {
    headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-store, no-transform", "x-accel-buffering": "no", "x-ttc-chat-cache": "MISS" }
  });
}
