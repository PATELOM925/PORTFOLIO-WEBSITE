// NVIDIA NIM OpenAI-compatible Chat Completions SSE client for Nemotron 3.5 Super (Tier-3 free fallback).
import { MODELS } from "../models";
import { readSse } from "../sse";
import { ProviderError, failureFromStatus, type ProviderEvent, type ProviderRequest, type Usage } from "./types";

export const NVIDIA_URL = "https://integrate.api.nvidia.com/v1/chat/completions";

export function nvidiaBody(request: ProviderRequest) {
  const spec = MODELS[request.model];
  return {
    model: request.modelId,
    stream: true,
    stream_options: { include_usage: true },
    temperature: 0.2,
    max_tokens: spec.maxTokens,
    chat_template_kwargs: { enable_thinking: false },
    messages: [{ role: "system", content: request.system }, ...request.messages.map((m) => ({ role: m.role, content: m.content }))]
  };
}

type NvidiaEvent = {
  choices?: Array<{ delta?: { content?: string | null }; finish_reason?: string | null }>;
  usage?: { prompt_tokens?: number; completion_tokens?: number };
  error?: { message?: string };
};

export async function* streamNvidia(request: ProviderRequest): AsyncGenerator<ProviderEvent> {
  const doFetch = request.fetch ?? fetch;
  let response: Response;
  try {
    response = await doFetch(NVIDIA_URL, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${request.apiKey}` },
      body: JSON.stringify(nvidiaBody(request)),
      signal: request.signal
    });
  } catch (error) {
    if (request.signal.aborted) throw error;
    throw new ProviderError("retryable", "network", null, error instanceof Error ? error.message : String(error));
  }
  if (!response.ok || !response.body) throw failureFromStatus(response.status, await response.text().catch(() => ""));

  const usage: Usage = { inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0 };
  let stop: "end" | "max_tokens" | "refusal" = "end";
  for await (const message of readSse(response.body)) {
    if (message.data === "[DONE]") break;
    let event: NvidiaEvent;
    try {
      event = JSON.parse(message.data) as NvidiaEvent;
    } catch {
      continue;
    }
    if (event.error?.message) throw new ProviderError("retryable", "stream_error", null, event.error.message);
    const choice = event.choices?.[0];
    if (choice?.delta?.content) yield { type: "text", text: choice.delta.content };
    if (choice?.finish_reason === "length") stop = "max_tokens";
    else if (choice?.finish_reason === "content_filter") stop = "refusal";
    if (event.usage) {
      usage.inputTokens = event.usage.prompt_tokens ?? usage.inputTokens;
      usage.outputTokens = event.usage.completion_tokens ?? usage.outputTokens;
    }
  }
  yield { type: "end", stop, usage };
}
