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
    back: 'Back',
    breadcrumbs: {
      navLabel: 'Breadcrumb',
      result: 'Result',
    },
  },
  home: {
    title: 'New audit',
    description: 'Check how ready your site is for AI citation.',
    urlLabel: 'Website URL',
    urlPlaceholder: 'https://example.com',
    continueLabel: 'Continue',
    step2Title: 'AI visibility options',
    step2Description: 'Optional: probe whether AI answers mention your brand.',
    includeAiLabel: 'Also probe AI visibility (needs <keysLink>API keys</keysLink>)',
    brandLabel: 'Brand name',
    brandPlaceholder: 'Acme',
    brandHint: 'Used when checking whether AI answers mention your brand.',
    brandRequired: 'Enter a brand name to run AI visibility probes.',
    regionLabel: 'Region / market (optional)',
    regionPlaceholder: 'Spain',
    regionHint: 'Helps disambiguate similar names. Does not reveal your website to the model.',
    submitLabel: 'Run GEO & AEO audit',
    recentTitle: 'Recent local audits',
    viewHistory: 'View all history',
    recentEmpty: 'No audits yet.',
    colBrand: 'Site',
    colScore: 'GEO Score',
    colChecked: 'Last checked',
    colAction: 'Action',
    scoreValue: '{{score}} / 100',
    openLabel: 'Open',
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
    strengthsTitle: 'What’s working',
    evidenceTitle: 'AI answer evidence',
    howScoresLink: 'How scores are calculated',
    actionPlanLabel: 'View action plan',
    exportHtmlLabel: 'Export HTML',
    exportPdfLabel: 'Export PDF',
    exportErrorLabel: 'Could not export the report. Try again.',
    reportTitle: 'Geo Lens audit report',
    reportScoreLabel: 'Overall score',
    reportDimensionsTitle: 'Dimensions',
    dimensionUnmeasured: 'Not measured',
    aiProbeKeysLink: 'Open API keys settings',
    evidence: {
      promptLabel: 'Prompt',
      answerLabel: 'Answer',
      brandMentioned: 'Brand mentioned',
      brandNotMentioned: 'Brand not mentioned',
      domainCited: 'Domain cited',
      domainNotCited: 'Domain not cited',
    },
  },
  verdicts: {
    site: {
      good: 'Strong site readiness for AI citation',
      warn: 'Site readiness needs work before AI engines can cite you reliably',
      bad: 'Site readiness is blocked for AI discovery',
    },
    compositeStrong: 'Strong overall GEO readiness and AI visibility',
    compositeSiteAhead:
      'Site readiness is ahead of AI visibility — probes show limited brand presence',
    compositeAiAhead:
      'AI mentions outpace on-page readiness — fix crawl and citation signals next',
  },
  findings: {
    'ai-probe-empty': {
      problem: 'AI visibility could not be measured.',
      whatToDo:
        'None of the configured AI providers returned an answer. Check your API keys in Settings, then run the audit again with AI visibility enabled.',
    },
    'brand-not-mentioned': {
      problem: 'Probed AI answers did not mention this brand.',
      whatToDo:
        'Publish clear brand entity pages and earn third-party mentions AI models can learn from.',
    },
    'domain-not-cited': {
      problem: 'Models mentioned the brand but did not cite the site.',
      whatToDo:
        'Strengthen official domain signals (About, schema, llms.txt) so answers can cite your URL.',
    },
    'missing-title': {
      problem: 'The page has no title tag.',
      whatToDo: 'Add a clear, unique <title> that names the brand and page topic.',
    },
    'title-too-short': {
      problem: 'The page title is too short to be useful for AI citation.',
      whatToDo: 'Expand the title to describe the brand and page in plain language.',
    },
    'title-too-long': {
      problem: 'The page title is very long and may be truncated in answers.',
      whatToDo: 'Shorten the title to roughly 50–60 characters while keeping the brand.',
    },
    title: {
      problem: 'Page has a clear title tag.',
      whatToDo: 'Keep the title unique and descriptive so AI systems can name the page accurately.',
    },
    'missing-meta-description': {
      problem: 'The page has no meta description.',
      whatToDo:
        'Add a meta description that summarizes what the page offers in one or two sentences.',
    },
    'meta-description-too-short': {
      problem: 'The meta description is too short to explain the page.',
      whatToDo:
        'Write a fuller description (about 120–160 characters) that AI systems can quote.',
    },
    'meta-description': {
      problem: 'Page has a useful meta description.',
      whatToDo: 'Keep it as a plain-language summary AI systems can quote when citing the page.',
    },
    'missing-h1': {
      problem: 'The page has no H1 heading.',
      whatToDo: 'Add one primary H1 that states the main topic of the page.',
    },
    'multiple-h1': {
      problem: 'The page has multiple H1 headings.',
      whatToDo: 'Keep a single H1 for the main topic and demote other headings to H2/H3.',
    },
    h1: {
      problem: 'Page has a single clear H1.',
      whatToDo: 'Keep one primary heading so the main topic stays unambiguous for citation.',
    },
    'missing-robots-txt': {
      problem: 'No robots.txt was found at the site origin.',
      whatToDo:
        'Publish a robots.txt and allow reputable AI crawlers (GPTBot, ClaudeBot, Google-Extended, PerplexityBot) unless you intentionally block them.',
    },
    'robots-txt': {
      problem: 'robots.txt is published at the site origin.',
      whatToDo: 'Keep it available so crawlers know how to treat AI bot access.',
    },
    'ai-bots-unknown': {
      problem: 'AI crawler access could not be verified from robots.txt.',
      whatToDo: 'Add robots.txt rules that explicitly allow the AI bots you want to be cited by.',
    },
    'ai-bots-blocked': {
      problem: 'Major AI crawlers are blocked in robots.txt ({{names}}).',
      whatToDo:
        'Allow GPTBot, ClaudeBot, Google-Extended, and PerplexityBot unless you have a deliberate reason to block them.',
    },
    'ai-bots-partially-blocked': {
      problem: 'Some AI crawlers are blocked in robots.txt ({{names}}).',
      whatToDo:
        'Review Disallow rules for AI bots and allow the engines that should discover your brand.',
    },
    'ai-bots': {
      problem: 'Major AI crawlers are not blocked in robots.txt.',
      whatToDo:
        'Keep GPTBot, ClaudeBot, Google-Extended, and PerplexityBot allowed unless you have a deliberate reason to block them.',
    },
    'missing-json-ld': {
      problem: 'No valid JSON-LD structured data was found on the page.',
      whatToDo:
        'Add schema.org JSON-LD (for example Organization or WebSite) so AI systems can understand the entity.',
    },
    'json-ld-weak-types': {
      problem: 'JSON-LD is present but lacks common entity types AI systems recognize.',
      whatToDo: 'Include schema types such as Organization, WebSite, Article, or FAQPage.',
    },
    'json-ld': {
      problem: 'Page includes useful JSON-LD structured data.',
      whatToDo:
        'Keep entity types like Organization or WebSite so AI systems can understand the brand.',
    },
    'missing-llms-txt': {
      problem: 'No llms.txt file was found at the site origin.',
      whatToDo:
        'Add an /llms.txt file that summarizes your brand and points AI systems to key pages.',
    },
    'llms-txt-too-thin': {
      problem: 'llms.txt exists but has very little useful content.',
      whatToDo:
        'Expand llms.txt with a short brand summary and links to important docs or pages.',
    },
    'llms-txt': {
      problem: 'llms.txt is present with useful content.',
      whatToDo: 'Keep the brand summary and key links up to date for AI crawlers.',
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
    description: 'How Geo Lens scores your site, optional AI checks, and how to connect tools like Cursor.',
    navLabel: 'Guide sections',
    scores: {
      title: 'How scores work',
      intro:
        'Geo Lens gives you one overall score from 0 to 100, plus a short verdict. Strong means 80 or higher — mid‑70s still means clear gaps to fix. That number comes from two checks: how ready your site is to be understood and cited by AI, and — if you turn it on — whether AI chat tools already talk about your brand.',
      siteReadiness: {
        title: 'Site readiness (always runs)',
        body:
          'First, Geo Lens reads your homepage and a few public files on your site. It does not guess: each item is a clear pass, partial pass, or miss, then those points become a 0–100 score.',
        checks: [
          'Clear page title, short description, and one main heading so AI can tell what the page is about.',
          'A robots.txt file that does not block major AI crawlers (for example GPTBot or ClaudeBot).',
          'Structured data (schema markup) that names your organization or site in a form machines understand.',
          'An llms.txt file that summarizes your brand and points to important pages.',
        ],
      },
      aiVisibility: {
        title: 'AI visibility (optional)',
        body:
          'If you enable “Also probe AI visibility” and add API keys in Settings, Geo Lens asks real AI models about your brand — the same kind of questions a buyer might type.',
        steps: [
          'It uses whichever keys you saved (OpenAI, Anthropic, Gemini, Grok, Groq, OpenRouter). Every provider with a key gets asked.',
          'It sends a couple of plain questions naming your brand (and optional region), such as “Tell me about [your brand] in Spain” — without telling the model your website.',
          'For each answer, it checks two simple things: does the reply name your brand, and does it include your website?',
          'Half of the AI score comes from brand mentions, half from website citations. More yeses → a higher score.',
          'You will see the full answers on the result screen as evidence. Failed or empty replies are skipped so one bad call does not invent a score.',
        ],
      },
      overall: {
        title: 'Your overall score',
        body:
          'Without AI probes, the big number is just site readiness. With probes, it is 70% site readiness and 30% AI visibility — so a solid site still matters most, while AI presence can lift or lower the total.',
      },
      gaps: {
        title: 'Gaps and the action plan',
        body:
          'Anything that costs points becomes a gap, sorted by impact (high, medium, low). Each gap says what is wrong in plain language and what to do next. The action plan is that same list in priority order — fix high-impact items first for the biggest lift.',
      },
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
        'Save any combination of OpenAI, Anthropic, Gemini, Grok, Groq, or OpenRouter keys in Settings. They stay in OS secure storage, never in SQLite.\n\nFor MCP-only use, set GEO_LENS_OPENAI_API_KEY, GEO_LENS_ANTHROPIC_API_KEY, GEO_LENS_GEMINI_API_KEY, GEO_LENS_GROK_API_KEY, GEO_LENS_GROQ_API_KEY, and/or GEO_LENS_OPENROUTER_API_KEY in the client environment.',
    },
  },
  settings: {
    title: 'Settings',
    description: 'API keys stay in OS secure storage — never in SQLite. Add at least one provider to probe AI visibility.',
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
    geminiKeyLabel: 'Gemini API key',
    grokKeyLabel: 'Grok (xAI) API key',
    groqKeyLabel: 'Groq API key',
    openRouterKeyLabel: 'OpenRouter API key',
    openaiKeyPlaceholder: 'sk-…',
    anthropicKeyPlaceholder: 'sk-ant-…',
    geminiKeyPlaceholder: 'AIza…',
    grokKeyPlaceholder: 'xai-…',
    groqKeyPlaceholder: 'gsk_…',
    openRouterKeyPlaceholder: 'sk-or-…',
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
