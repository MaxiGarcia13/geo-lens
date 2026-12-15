import type { ChatCompletionClient } from './types.js';
import { DEFAULT_OPENAI_MODEL } from './types.js';

export function createOpenAiClient(
  apiKey: string,
  model: string = DEFAULT_OPENAI_MODEL,
  fetchImpl: typeof fetch = globalThis.fetch.bind(globalThis),
): ChatCompletionClient {
  return {
    providerLabel: 'OpenAI',
    async complete(prompt) {
      const response = await fetchImpl('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0,
          messages: [
            { role: 'user', content: prompt },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI probe failed (${response.status})`);
      }

      const payload = await response.json() as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const content = payload.choices?.[0]?.message?.content?.trim();
      if (!content) {
        throw new Error('OpenAI probe returned an empty answer');
      }
      return content;
    },
  };
}
