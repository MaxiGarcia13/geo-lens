export interface AiEvidence {
  providerLabel: string;
  prompt: string;
  answerSnippet: string;
  brandMentioned: boolean;
  domainCited: boolean;
  // Optional so audits saved before category probes still load.
  brandRank?: number | null;
  competitorsMentioned?: string[];
}
