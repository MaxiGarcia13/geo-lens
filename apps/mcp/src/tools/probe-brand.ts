import { runLlmProbes } from '@geo-lens/analysis';
import { loadLlmCredentials } from '../credentials.js';
import { toolError, toolJson } from '../format.js';

export interface ProbeBrandArgs {
  brand: string;
  url: string;
}

export async function handleProbeBrand(args: ProbeBrandArgs) {
  try {
    const credentials = loadLlmCredentials();
    if (!credentials.openaiApiKey && !credentials.anthropicApiKey) {
      return toolError(
        'No API keys available. Save keys in Geo Lens Settings or set GEO_LENS_OPENAI_API_KEY / GEO_LENS_ANTHROPIC_API_KEY.',
      );
    }

    const result = await runLlmProbes({
      brand: args.brand,
      url: args.url,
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
