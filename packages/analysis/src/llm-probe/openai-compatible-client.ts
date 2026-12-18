import type { ChatCompletionClient } from './types.js';
import OpenAI from 'openai';

const EMPTY_COMPLETION_RETRIES = 1;
const GPT_OSS_MAX_COMPLETION_TOKENS = 2048;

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
      let lastEmptyError: Error | undefined;

      for (let attempt = 0; attempt <= EMPTY_COMPLETION_RETRIES; attempt++) {
        const completion = await client.chat.completions.create({
          model: options.model,
          ...(options.temperature == null
            ? {}
            : { temperature: options.temperature }),
          ...gptOssCompletionParams(options.model),
          messages: [
            { role: 'user', content: prompt },
          ],
        });

        const content = completion.choices[0]?.message?.content?.trim();
        if (content) {
          return content;
        }

        lastEmptyError = new Error(
          `${options.providerLabel} probe returned an empty answer`,
        );
      }

      throw lastEmptyError ?? new Error(
        `${options.providerLabel} probe returned an empty answer`,
      );
    },
  };
}

export function isGptOssModel(model: string): boolean {
  return model.trim().toLowerCase().includes('gpt-oss');
}

export function gptOssCompletionParams(
  model: string,
): Record<string, string | number> {
  if (!isGptOssModel(model)) {
    return {};
  }

  // Reasoning tokens share the completion budget; low effort + headroom
  // keeps message.content from coming back empty on Groq/OpenRouter.
  return {
    reasoning_effort: 'low',
    max_completion_tokens: GPT_OSS_MAX_COMPLETION_TOKENS,
  };
}
