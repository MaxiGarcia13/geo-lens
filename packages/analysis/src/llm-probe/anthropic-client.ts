import type { ChatCompletionClient } from './types.js';
import { DEFAULT_ANTHROPIC_MODEL } from './types.js';

export function createAnthropicClient(
  apiKey: string,
  model: string = DEFAULT_ANTHROPIC_MODEL,
  fetchImpl: typeof fetch = globalThis.fetch.bind(globalThis),
): ChatCompletionClient {
  return {
    providerLabel: 'Anthropic',
    async complete(prompt) {
      const response = await fetchImpl('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model,
          max_tokens: 512,
          temperature: 0,
          messages: [
            { role: 'user', content: prompt },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`Anthropic probe failed (${response.status})`);
      }

      const payload = await response.json() as {
        content?: Array<{ type?: string; text?: string }>;
      };
      const text = payload.content
        ?.filter((block) => block.type === 'text' && typeof block.text === 'string')
        .map((block) => block.text!)
        .join('\n')
        .trim();

      if (!text) {
        throw new Error('Anthropic probe returned an empty answer');
      }
      return text;
    },
  };
}
