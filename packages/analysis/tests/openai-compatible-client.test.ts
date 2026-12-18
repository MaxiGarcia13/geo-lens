import { describe, expect, it } from 'vitest';
import {
  gptOssCompletionParams,
  isGptOssModel,
} from '../src/llm-probe/openai-compatible-client.js';

describe('gpt-oss completion params', () => {
  it('detects gpt-oss model ids', () => {
    expect(isGptOssModel('openai/gpt-oss-20b')).toBe(true);
    expect(isGptOssModel('openai/gpt-oss-120b')).toBe(true);
    expect(isGptOssModel('llama-3.3-70b-versatile')).toBe(false);
  });

  it('adds low reasoning effort and token headroom for gpt-oss', () => {
    expect(gptOssCompletionParams('openai/gpt-oss-20b')).toEqual({
      reasoning_effort: 'low',
      max_completion_tokens: 2048,
    });
    expect(gptOssCompletionParams('llama-3.3-70b-versatile')).toEqual({});
  });
});
