import type { AiEvidence } from '@geo-lens/shared';
import type { LlmProbeRequest, LlmProbeResult } from './types.js';
import { answerSnippet, brandIsMentioned, domainIsCited } from './analyze-answer.js';
import { buildProbePrompts } from './build-probe-prompts.js';
import { createProbeClients } from './create-probe-clients.js';
import { scoreAiVisibility } from './score-ai-visibility.js';

export async function runLlmProbes(
  request: LlmProbeRequest,
): Promise<LlmProbeResult | null> {
  const clients = createProbeClients(request);
  if (clients.length === 0) {
    return null;
  }

  const prompts = buildProbePrompts(request.brand, request.region);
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
      } catch (error) {
        console.error(`AI probe failed (${client.providerLabel})`, error);
      }
    }
  }

  return scoreAiVisibility(evidence);
}
