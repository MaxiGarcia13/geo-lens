import type { ChatCompletionClient, LlmProbeRequest } from './types.js';
import { createOpenAiCompatibleClient } from './openai-compatible-client.js';
import { LLM_PROVIDERS } from './provider-registry.js';

export function createProbeClients(request: LlmProbeRequest): ChatCompletionClient[] {
  const fetchImpl = request.fetchImpl ?? globalThis.fetch.bind(globalThis);
  const clients: ChatCompletionClient[] = [];

  for (const provider of LLM_PROVIDERS) {
    const apiKey = request.credentials[provider.apiKeyField]?.trim();
    if (!apiKey) {
      continue;
    }

    const model = request.credentials[provider.modelField]?.trim()
      || provider.defaultModel;

    clients.push(
      createOpenAiCompatibleClient({
        providerLabel: provider.label,
        baseUrl: provider.baseUrl,
        apiKey,
        model,
        headers: provider.headers,
        temperature: provider.temperature,
        fetchImpl,
      }),
    );
  }

  return clients;
}
