import type { DesktopMessages } from './types.js';

export const en = {
  shell: {
    brand: 'Geo Lens',
    home: 'New audit',
    history: 'History',
    guide: 'Guide',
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
      probe: 'Checking whether AI answers mention your brand',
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
    exportHtmlLabel: 'Export HTML',
    exportPdfLabel: 'Export PDF',
    reportTitle: 'Geo Lens audit report',
    reportScoreLabel: 'Overall score',
    reportDimensionsTitle: 'Dimensions',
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
  guide: {
    title: 'Guide',
    description: 'How Geo Lens scores sites and how to connect the local MCP server.',
    navLabel: 'Guide sections',
    scores: {
      title: 'How scores work',
      intro:
        'Every audit starts with a deterministic site-readiness pass. AI visibility is optional and only runs when you enable it and API keys are available.',
      steps: [
        'Crawl collects page HTML plus robots.txt, llms.txt, and structured-data signals.',
        'Site readiness scores those signals on a 0–100 rubric and turns misses into actionable gaps.',
        'If AI visibility is enabled, Geo Lens probes 1–2 models for brand mention and domain citation.',
        'AI visibility itself is scored from mention and citation rates across successful probe answers.',
      ],
      composite:
        'When AI probes run, the hero score is 70% site readiness + 30% AI visibility. Without probes, the hero score is site readiness alone.',
    },
    mcp: {
      title: 'Set up local MCP',
      intro:
        'Geo Lens ships a stdio MCP server (geo-lens-mcp). Agents can run audits and read history without opening the UI. Keys come from OS secure storage or GEO_LENS_* environment variables.',
      providers: [
        {
          name: 'Cursor',
          body:
            'Open Cursor Settings → MCP, then paste the copied mcp.json snippet (or merge the geo-lens entry into ~/.cursor/mcp.json). Restart MCP or reload the window so tools like audit_url appear.',
        },
        {
          name: 'Claude Desktop',
          body:
            'Edit claude_desktop_config.json and add the same mcpServers.geo-lens command/args block. Fully quit and reopen Claude Desktop so it respawns the stdio server.',
        },
        {
          name: 'Other MCP clients',
          body:
            'Any client that can launch a local stdio server can use the same command. Point it at apps/mcp/bin/geo-lens-mcp.mjs (dev) or the bundled geo-lens-mcp binary once the desktop installer ships it.',
        },
      ],
      copyLabel: 'Copy MCP config',
      copiedLabel: 'Copied',
      copyErrorLabel: 'Could not copy. Copy the snippet from the README instead.',
    },
    keys: {
      title: 'API keys',
      body:
        'Save OpenAI and/or Anthropic keys in Settings. They stay in OS secure storage, never in SQLite.\n\nFor MCP-only use, you can also set GEO_LENS_OPENAI_API_KEY and GEO_LENS_ANTHROPIC_API_KEY in the client environment.',
    },
  },
  settings: {
    title: 'Settings',
    description: 'API keys stay in OS secure storage — never in SQLite.',
    navLabel: 'Settings sections',
    sections: {
      general: 'General',
      appearance: 'Appearance',
      apiKeys: 'API keys',
    },
    generalDescription: 'Choose the language for the desktop UI.',
    appearanceDescription: 'Switch between light and dark mode.',
    languageLabel: 'Language',
    languageGroupLabel: 'Language',
    themeLabel: 'Theme',
    themeGroup: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    openaiKeyLabel: 'OpenAI API key',
    anthropicKeyLabel: 'Anthropic API key',
    openaiKeyPlaceholder: 'sk-…',
    anthropicKeyPlaceholder: 'sk-ant-…',
    saveLabel: 'Save settings',
    savedLabel: 'Saved',
    saveErrorLabel: 'Could not save settings. Try again.',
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
