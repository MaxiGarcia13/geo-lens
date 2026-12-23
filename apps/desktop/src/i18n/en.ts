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
    title: 'Run GEO & AEO Audit',
    description: 'Check how ready your site is for AI citation.',
    urlLabel: 'Website URL',
    urlPlaceholder: 'https://example.com',
    urlHint: 'Paste your homepage or key landing page.',
    includeAiTitle: 'Read the page like an AI',
    includeAiDescription:
      'Ask a model how it understands your page. It reads the page text, not what it remembers about your brand.',
    keysReadyOne: '{{count}} key ready',
    keysReadyOther: '{{count}} keys ready',
    setupKeysHint:
      'Add an API key in <keysLink>Settings</keysLink> to let AI read your page.',
    manageKeysHint: 'Optional — turn this on so AI can read your page. <keysLink>Manage API keys</keysLink>',
    manageKeysLink: 'Manage API keys →',
    brandLabel: 'Brand name',
    brandPlaceholder: 'e.g. Northstar Legal',
    brandHint: 'Optional. Used as the site name in history and reports.',
    aiInsightsHint:
      'The model reads your page text and writes a brief. It does not ask whether it already knows your brand.',
    submitLabel: 'Run GEO & AEO Audit',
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
      brief: 'Reading your page like an AI would',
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
    howScoresLink: 'How scores are calculated',
    exportHtmlLabel: 'Export HTML',
    exportPdfLabel: 'Export PDF',
    exportErrorLabel: 'Could not export the report. Try again.',
    reportTitle: 'Geo Lens audit report',
    reportScoreLabel: 'Overall score',
    reportDimensionsTitle: 'Dimensions',
    dimensionUnmeasured: 'Not measured',
    aiProbeKeysLink: 'Open API keys settings',
    brief: {
      title: 'How AI reads your page',
      description: 'Written by {{provider}} from your page content only — not from what the model remembers.',
      categoryLabel: 'Category',
      audienceLabel: 'Audience',
      locationLabel: 'Location',
      locationUnknown: 'Not stated on the page',
      positioning: {
        match: 'Matches your positioning',
        partial: 'Partly matches your positioning',
        mismatch: 'Does not match your positioning',
      },
      offeringsTitle: 'What you offer',
      claimsTitle: 'Claims AI can quote',
      answersTitle: 'Questions your page answers',
      missingTitle: 'What AI could not find',
    },
    tryYourself: {
      title: 'Try it yourself',
      description:
        'Open these prompts in the AI apps your buyers use. Those apps search the web, so you see what a buyer would see today.',
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      openIn: 'Open in {{app}}',
      missingCategory:
        'The category could not be determined, so there are no prompts to try. Turn on the page brief so Geo Lens can read a category from the page.',
      missingCategoryExport:
        'The category could not be determined, so there are no prompts to try.',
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
    'ai-category-missing': {
      problem: 'AI visibility could not be measured because no market category is known.',
      whatToDo:
        'Turn on the page brief so Geo Lens can read a category from the page, then run the audit again.',
    },
    'brand-absent-from-category': {
      problem: 'AI answers for your category did not mention this brand.',
      whatToDo:
        'Publish pages that name your category, audience, and region in plain words, and earn mentions on comparison and review sites AI models read.',
    },
    'competitors-outrank-brand': {
      problem: 'Competitors appear in more AI answers than you: {{detail}}.',
      whatToDo:
        'Study the pages and listings that cite these competitors, then publish comparison and use-case content that answers the same questions.',
    },
    'page-text-thin': {
      problem: 'AI crawlers see almost no text on this page without running JavaScript.',
      whatToDo:
        'Render the main content in the HTML (server-side or static) so AI assistants can read and cite it.',
    },
    'page-brief-missing-info': {
      problem: 'AI could not find this on the page: {{detail}}',
      whatToDo:
        'State it clearly on the page (a short section or FAQ entry) so AI answers can quote it.',
    },
    'positioning-mismatch': {
      problem: 'AI reads this page differently from how you want to be seen: {{detail}}',
      whatToDo:
        'Rewrite the headline, intro, and meta description so they state your intended positioning in plain words.',
    },
    'positioning-partial': {
      problem: 'AI only partly matches your intended positioning: {{detail}}',
      whatToDo: 'Make the missing part of your positioning explicit near the top of the page.',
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
    'title': {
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
    'h1': {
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
        'Geo Lens gives you one overall score from 0 to 100, plus a short verdict. Strong means 80 or higher — mid‑70s still means clear gaps to fix. That number is how ready your site is to be understood and cited by AI.',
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
        title: 'How AI reads your page (optional)',
        body:
          'If you turn this on and add API keys in Settings, one model reads your page text and writes a brief. Whether buyers find you in ChatGPT or Perplexity is something you check yourself, because those apps search the web.',
        steps: [
          'The model reads only your page, not what it remembers about your brand.',
          'The brief says what you do, who it is for, which buyer questions the page answers, and what is missing.',
          'Missing facts become gaps in the action plan.',
          'If the brief finds a category, Geo Lens builds prompts that never name your brand. Copy them or open them in ChatGPT, Perplexity, Claude, or Google and see if you appear.',
        ],
      },
      overall: {
        title: 'Your overall score',
        body:
          'The big number is site readiness. The page brief and the prompts to try yourself do not change that score.',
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
            'Any client that can launch a local stdio server can use the same command. Point it at apps/mcp/bin/geo-lens-mcp.mjs during development, or at the geo-lens-mcp binary installed with the desktop app.',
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
    description: 'API keys stay in OS secure storage — never in SQLite. Add at least one provider so AI can read your page.',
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
  auditErrors: {
    invalidUrl: 'Enter a valid website URL, such as https://example.com.',
    unreachable:
      'Could not connect to this website. Check the URL, or try again later if the site is down. Some servers use an outdated HTTPS setup that Geo Lens cannot open.',
    timeout: 'The website took too long to respond. Try again in a moment.',
    http: 'The website returned an error ({{status}}). Check the URL and try again.',
    notHtml: 'That URL did not return a web page.',
    saveFailed: 'The audit finished, but it could not be saved on this machine.',
    generic: 'Could not finish the audit. Try again.',
  },
} as const satisfies DesktopMessages;
