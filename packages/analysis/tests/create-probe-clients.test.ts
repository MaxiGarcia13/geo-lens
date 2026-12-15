import { describe, expect, it } from 'vitest';
import { createProbeClients } from '../src/llm-probe/create-probe-clients.js';

describe('createProbeClients', () => {
  it('builds one client per configured provider key', () => {
    const clients = createProbeClients({
      brand: 'Acme',
      url: 'https://example.com',
      credentials: {
        openaiApiKey: 'sk-openai',
        geminiApiKey: 'AIza',
        openRouterApiKey: 'sk-or',
      },
    });

    expect(clients.map((client) => client.providerLabel)).toEqual([
      'OpenAI',
      'Gemini',
      'OpenRouter',
    ]);
  });

  it('returns no clients when keys are blank', () => {
    const clients = createProbeClients({
      brand: 'Acme',
      url: 'https://example.com',
      credentials: {
        anthropicApiKey: '   ',
      },
    });

    expect(clients).toEqual([]);
  });
});
