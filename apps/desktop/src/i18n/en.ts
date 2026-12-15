import type { DesktopMessages } from './types.js';

export const en = {
  shell: {
    brand: 'Geo Lens',
    home: 'New audit',
    history: 'History',
    settings: 'Settings',
    mcpStatus: 'MCP ready',
    sqliteStatus: 'Local SQLite',
    localeGroup: 'Language',
  },
  home: {
    title: 'New audit',
    description: 'Check how ready your site is for AI citation.',
    brandLabel: 'Brand name',
    brandPlaceholder: 'Acme',
    urlLabel: 'Website URL',
    urlPlaceholder: 'https://example.com',
    includeAiLabel: 'Also probe AI visibility (needs API keys)',
    submitLabel: 'Run GEO & AEO audit',
  },
  analyzing: {
    title: 'Analyzing',
    description: 'Working through readiness checks for your site.',
    steps: {
      crawl: 'Reading your pages and site signals',
      score: 'Scoring readiness and listing gaps',
    },
  },
  result: {
    bandLabels: {
      good: 'Strong',
      warn: 'Needs work',
      bad: 'Blocked',
    },
    dimensionLabels: {
      'site-readiness': 'Site readiness',
      'ai-visibility': 'AI visibility',
    },
    impactLabels: {
      high: 'High impact',
      medium: 'Medium impact',
      low: 'Low impact',
    },
    gapsTitle: 'Top gaps',
    evidenceTitle: 'AI answer evidence',
    actionPlanLabel: 'View action plan',
    exportLabel: 'Export report',
    evidence: {
      promptLabel: 'Prompt',
      answerLabel: 'Answer snippet',
      brandMentioned: 'Brand mentioned',
      brandNotMentioned: 'Brand not mentioned',
      domainCited: 'Domain cited',
      domainNotCited: 'Domain not cited',
    },
  },
  actionPlan: {
    title: 'Action plan',
    description: 'Work these gaps in order for the biggest readiness lift.',
    empty: 'No gaps found — keep your site signals strong.',
    impactLabels: {
      high: 'High impact',
      medium: 'Medium impact',
      low: 'Low impact',
    },
  },
  history: {
    title: 'History',
    description: 'Saved audits on this machine.',
    empty: 'No saved audits yet.',
    bandLabels: {
      good: 'Strong',
      warn: 'Needs work',
      bad: 'Blocked',
    },
  },
  settings: {
    title: 'Settings',
    description: 'API keys stay in OS secure storage — never in SQLite.',
    languageLabel: 'Language',
    languageGroupLabel: 'Language',
    openaiKeyLabel: 'OpenAI API key',
    anthropicKeyLabel: 'Anthropic API key',
    openaiKeyPlaceholder: 'sk-…',
    anthropicKeyPlaceholder: 'sk-ant-…',
    modelLabel: 'Default model',
    modelPlaceholder: 'gpt-4.1-mini',
    saveLabel: 'Save settings',
  },
  bandLabels: {
    good: 'Strong',
    warn: 'Needs work',
    bad: 'Blocked',
  },
  dimensionLabels: {
    'site-readiness': 'Site readiness',
    'ai-visibility': 'AI visibility',
  },
  impactLabels: {
    high: 'High impact',
    medium: 'Medium impact',
    low: 'Low impact',
  },
  auditError: 'Could not finish the audit. Check the URL and try again.',
} as const satisfies DesktopMessages;
