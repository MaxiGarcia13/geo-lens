import { hasAnyApiKey, runLlmProbes } from '@geo-lens/analysis';
import { loadLlmCredentials } from '../credentials.js';
import { toolError, toolJson } from '../format.js';

export interface ProbeBrandArgs {
  brand: string;
  url: string;
  region?: string;
}

export async function handleProbeBrand(args: ProbeBrandArgs) {
  try {
    const credentials = loadLlmCredentials();
    if (!hasAnyApiKey(credentials)) {
      return toolError(
        'No API keys available. Save keys in Geo Lens Settings or set GEO_LENS_*_API_KEY for OpenAI, Anthropic, Gemini, Grok, Groq, or OpenRouter.',
      );
    }

    const region = args.region?.trim();
    const result = await runLlmProbes({
      brand: args.brand,
      url: args.url,
      ...(region ? { region } : {}),
      credentials,
    });

    if (!result) {
      return toolError('AI visibility probe did not run.');
    }

    return toolJson(result);
  } catch (error) {
    return toolError(error instanceof Error
      ? error.message
      : 'Probe failed');
  }
}
