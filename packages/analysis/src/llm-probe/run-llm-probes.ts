import type { AiEvidence } from '@geo-lens/shared';
import type {
  ChatCompletionClient,
  LlmProbeRequest,
  LlmProbeResult,
} from './types.js';
import { answerSnippet, brandIsMentioned, domainIsCited } from './analyze-answer.js';
import { createAnthropicClient } from './anthropic-client.js';
import { buildProbePrompts } from './build-probe-prompts.js';
import { createOpenAiClient } from './openai-client.js';
import { scoreAiVisibility } from './score-ai-visibility.js';

export async function runLlmProbes(
  request: LlmProbeRequest,
): Promise<LlmProbeResult | null> {
  const clients = createClients(request);
  if (clients.length === 0) {
    return null;
  }

  const prompts = buildProbePrompts(request.brand, request.url);
  const evidence: AiEvidence[] = [];

  for (const client of clients) {
    for (const prompt of prompts) {
      try {
        const answer = await client.complete(prompt);
        evidence.push({
          providerLabel: client.providerLabel,
          prompt,
          answerSnippet: answerSnippet(answer),
          brandMentioned: brandIsMentioned(answer, request.brand),
          domainCited: domainIsCited(answer, request.url),
        });
      } catch {
        // Skip failed provider/prompt pairs; score from whatever succeeded.
      }
    }
  }

  return scoreAiVisibility(evidence);
}

function createClients(request: LlmProbeRequest): ChatCompletionClient[] {
  const fetchImpl = request.fetchImpl ?? globalThis.fetch.bind(globalThis);
  const clients: ChatCompletionClient[] = [];
  const { credentials } = request;

  if (credentials.openaiApiKey?.trim()) {
    clients.push(
      createOpenAiClient(
        credentials.openaiApiKey.trim(),
        credentials.openaiModel,
        fetchImpl,
      ),
    );
  }

  if (credentials.anthropicApiKey?.trim()) {
    clients.push(
      createAnthropicClient(
        credentials.anthropicApiKey.trim(),
        credentials.anthropicModel,
        fetchImpl,
      ),
    );
  }

  return clients;
}
