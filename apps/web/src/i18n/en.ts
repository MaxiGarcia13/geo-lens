import type { WebMessages } from './types.js';

export const en: WebMessages = {
  meta: {
    title: 'Geo Lens — GEO and AEO audits for AI citation',
    description:
      'See how ready a site is to be cited by AI search, with a clear score, plain-language gaps, and an action plan.',
  },
  header: {
    localeGroup: 'Language',
    themeGroup: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    navLabel: 'Landing navigation',
    navHow: 'How it works',
    navDesktop: 'Desktop & MCP',
    navWeb: 'Web App',
    openWebCta: 'Open Web App',
    downloadCta: 'Download Desktop',
  },
  hero: {
    tag: 'Built for marketing & SEO leads',
    title: 'Know how AI engines read and cite your brand',
    description:
      'Paste a brand and URL. Geo Lens checks whether AI systems can read and cite your pages, then gives your team a big score, plain-language gaps, and a clear action plan instead of technical crawl dumps.',
    primaryCta: 'Try Web App now',
    secondaryCta: 'Download for Mac & Windows',
    meta: 'Browser history stays on this device · Desktop ships geo-lens-mcp for any agent · English & Spanish UI',
  },
  preview: {
    brand: 'Geo Lens',
    url: 'https://geolens.app',
    status: 'Ready to cite',
    scoreLabel: 'GEO & AEO Readiness',
    maxLabel: '/ 100',
    briefLabel: 'Page brief',
    briefValue: 'Optional, when you add a key',
    gapsTitle: 'Plain-language gaps',
    gapReady: 'AI crawlers can read your core service and pricing pages.',
    gapMissing: 'Homepage lacks a 2-sentence brand summary for direct AI answers.',
    topAction: 'Top action: Add a clear FAQ and brand summary',
    cta: 'Run your site',
  },
  bento: {
    clarityTitle: 'Built for clarity, not crawl dumps',
    clarityBody:
      'Paste a brand name and website URL. Geo Lens checks whether AI systems can read and cite your pages, then hands you a prioritized fix list.',
    readinessTitle: 'GEO & AEO Readiness',
    readinessBody: 'Checks bot access, structured facts, and answer-ready headings.',
    briefTitle: 'Optional page brief',
    briefBody:
      'On desktop, add your own API key so a model can read the crawled page and report what the business is, who it serves, and what is missing.',
    desktopTitle: 'Local-first Desktop & MCP',
    desktopBody:
      'Install the Tauri desktop app to keep audit history in local SQLite. The same install ships geo-lens-mcp so any agent can run the same audits locally.',
    sqliteTitle: 'Local SQLite + geo-lens-mcp',
    sqliteBody: 'Private to your machine · Zero cloud lock-in',
  },
  banner: {
    title: 'Same readiness check right in your browser',
    description:
      'Need a quick score without installing anything? Open the Geo Lens Web App for site readiness, plain-language gaps, and an action plan in English or Spanish.',
    cta: 'Launch Web App',
  },
  footer: {
    tag: '· GEO/AEO readiness',
    desktop: 'Desktop (Tauri)',
    web: 'Web App',
    mcp: 'geo-lens-mcp',
    github: 'GitHub',
  },
  audit: {
    shell: {
      newAudit: 'New audit',
      history: 'History',
      guide: 'Guide',
      landing: 'Home',
      navLabel: 'Primary navigation',
      back: 'Back',
    },
    home: {
      title: 'Run GEO & AEO Audit',
      description: 'Check how ready your site is for AI citation.',
      brandLabel: 'Brand name',
      brandPlaceholder: 'e.g. Geo Lens',
      brandHint: 'Optional. Used as the site name in history.',
      urlLabel: 'Website URL',
      urlPlaceholder: 'https://geolens.app',
      urlHint: 'Paste your homepage or key landing page.',
      submitLabel: 'Run GEO & AEO Audit',
      recentTitle: 'Recent audits',
      viewHistory: 'View all history',
      recentEmpty: 'No audits yet.',
      colBrand: 'Site',
      colScore: 'GEO Score',
      colChecked: 'Last checked',
      colAction: 'Action',
      scoreValue: '{{score}} / 100',
      openLabel: 'Open',
    },
    guide: {
      title: 'How scores work',
      intro:
        'Geo Lens gives you one overall score from 0 to 100, plus a short verdict. Strong means 80 or higher — mid-70s still means clear gaps to fix. That number is how ready your site is to be understood and cited by AI.',
      siteReadinessTitle: 'Site readiness',
      siteReadinessBody:
        'Geo Lens reads your homepage and a few public files on your site. Each item is a clear pass, partial pass, or miss, then those points become a 0–100 score.',
      siteChecks: [
        'Clear page title, short description, and one main heading so AI can tell what the page is about.',
        'A robots.txt file that does not block major AI crawlers (for example GPTBot or ClaudeBot).',
        'Structured data (schema markup) that names your organization or site in a form machines understand.',
        'An llms.txt file that summarizes your brand and points to important pages.',
      ],
      overallTitle: 'Your overall score',
      overallBody:
        'The big number is site readiness. The web auditor scores that check only.',
      gapsTitle: 'Gaps and the action plan',
      gapsBody:
        'Anything that costs points becomes a gap, sorted by impact (high, medium, low). Each gap says what is wrong in plain language and what to do next. The action plan is that same list in priority order — fix high-impact items first for the biggest lift.',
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
      dimensionLabel: 'Site readiness',
      impactLabels: {
        high: 'High impact',
        medium: 'Medium impact',
        low: 'Low impact',
      },
      gapsTitle: 'Top gaps',
      strengthsTitle: 'What’s working',
      actionPlanCta: 'Open action plan',
      newAuditCta: 'Run another audit',
      missing: 'This audit is not saved in this browser.',
    },
    actionPlan: {
      title: 'Action plan',
      description: 'Work these gaps in order for the biggest readiness lift.',
      empty: 'No gaps found — keep your site signals strong.',
      backToResult: 'Back to result',
      impactLabels: {
        high: 'High impact',
        medium: 'Medium impact',
        low: 'Low impact',
      },
    },
    history: {
      title: 'History',
      description: 'Saved audits in this browser.',
      empty: 'No saved audits yet.',
      openLabel: 'Open',
      bandLabels: {
        good: 'Strong',
        warn: 'Needs work',
        bad: 'Blocked',
      },
    },
    verdicts: {
      good: 'Strong site readiness for AI citation',
      warn: 'Site readiness needs work before AI engines can cite you reliably',
      bad: 'Site readiness is blocked for AI discovery',
    },
    errors: {
      'invalid-url': 'Enter a valid http or https URL.',
      'blocked-url': 'That address cannot be audited from the web app.',
      'unreachable': 'The site could not be reached. Check the URL and try again.',
      'timeout': 'The site took too long to respond. Try again.',
      'http': 'The site returned an error ({{status}}).',
      'not-html': 'That URL did not return a web page.',
      'generic': 'The audit could not be completed. Try again.',
    },
    findings: {
      'page-text-thin': {
        problem: 'AI crawlers see almost no text on this page without running JavaScript.',
        whatToDo:
          'Render the main content in the HTML (server-side or static) so AI assistants can read and cite it.',
      },
      'missing-title': {
        problem: 'The page has no title tag.',
        whatToDo: 'Add a clear, unique title that names the brand and page topic.',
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
  },
};
