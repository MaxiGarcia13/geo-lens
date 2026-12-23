import type { PageBrief } from '@geo-lens/shared';
import type { PageBriefPromptInput } from './build-page-brief-prompt.js';
import type { ChatCompletionClient } from './types.js';
import { buildPageBriefPrompt } from './build-page-brief-prompt.js';
import { parsePageBrief } from './parse-page-brief.js';

// One successful provider is enough; later clients are only a fallback.
export async function runPageBrief(
  clients: ChatCompletionClient[],
  input: PageBriefPromptInput,
): Promise<PageBrief | null> {
  const prompt = buildPageBriefPrompt(input);

  for (const client of clients) {
    try {
      const answer = await client.complete(prompt);
      const brief = parsePageBrief(answer, client.providerLabel);
      if (brief) {
        return brief;
      }
    } catch (error) {
      console.error(`Page brief failed (${client.providerLabel})`, error);
    }
  }

  return null;
}
