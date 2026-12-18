import type { AiEvidence, Finding } from '@geo-lens/shared';
import type { LlmProbeResult } from './types.js';
import { aiVisibilityVerdict } from '../score/ai-visibility-verdict.js';

export function scoreAiVisibility(evidence: AiEvidence[]): LlmProbeResult {
  if (evidence.length === 0) {
    return {
      score: null,
      verdict: aiVisibilityVerdict(0),
      evidence: [],
      findings: [
        missingProbeFinding(),
      ],
    };
  }

  const mentionedCount = evidence.filter((item) => item.brandMentioned).length;
  const citedCount = evidence.filter((item) => item.domainCited).length;
  const mentionScore = (mentionedCount / evidence.length) * 50;
  const citationScore = (citedCount / evidence.length) * 50;
  const score = Math.round(mentionScore + citationScore);

  const findings: Finding[] = [];
  if (mentionedCount === 0) {
    findings.push({
      id: 'brand-not-mentioned',
      dimensionId: 'ai-visibility',
      impact: 'high',
      kind: 'gap',
      problem: 'Probed AI answers did not mention this brand.',
      whatToDo: 'Publish clear brand entity pages and earn third-party mentions AI models can learn from.',
      status: 'pending',
    });
  } else if (citedCount === 0) {
    findings.push({
      id: 'domain-not-cited',
      dimensionId: 'ai-visibility',
      impact: 'medium',
      kind: 'gap',
      problem: 'Models mentioned the brand but did not cite the site.',
      whatToDo: 'Strengthen official domain signals (About, schema, llms.txt) so answers can cite your URL.',
      status: 'pending',
    });
  }

  return {
    score,
    verdict: aiVisibilityVerdict(score),
    evidence,
    findings,
  };
}

function missingProbeFinding(): Finding {
  return {
    id: 'ai-probe-empty',
    dimensionId: 'ai-visibility',
    impact: 'high',
    kind: 'gap',
    problem: 'AI visibility could not be measured.',
    whatToDo:
      'None of the configured AI providers returned an answer. Check your API keys in Settings, then run the audit again with AI visibility enabled.',
    status: 'pending',
  };
}
