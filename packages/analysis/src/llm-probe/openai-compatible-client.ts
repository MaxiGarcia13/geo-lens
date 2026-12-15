import type { ChatCompletionClient } from './types.js';
import OpenAI from 'openai';

export interface OpenAiCompatibleClientOptions {
  providerLabel: string;
  baseUrl: string;
  apiKey: string;
  model: string;
  headers?: Record<string, string>;
  temperature?: number;
  fetchImpl?: typeof fetch;
}

export function createOpenAiCompatibleClient(
  options: OpenAiCompatibleClientOptions,
): ChatCompletionClient {
  const client = new OpenAI({
    apiKey: options.apiKey,
    baseURL: options.baseUrl,
    fetch: options.fetchImpl,
    defaultHeaders: options.headers,
    // Desktop/Vite run in a webview; keys stay in the user's local secure store.
    dangerouslyAllowBrowser: true,
  });

  return {
    providerLabel: options.providerLabel,
    async complete(prompt) {
      const completion = await client.chat.completions.create({
        model: options.model,
        ...(options.temperature == null
          ? {}
          : { temperature: options.temperature }),
        messages: [
          { role: 'user', content: prompt },
        ],
      });

      const content = completion.choices[0]?.message?.content?.trim();
      if (!content) {
        throw new Error(`${options.providerLabel} probe returned an empty answer`);
      }
      return content;
    },
  };
}
