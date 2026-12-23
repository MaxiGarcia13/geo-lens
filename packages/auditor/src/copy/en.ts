import type { AuditorMessages } from './types.js';

export const en: AuditorMessages = {
  shell: {
    brand: 'Geo Lens',
    back: 'Back',
    newAudit: 'New audit',
    history: 'History',
    guide: 'Guide',
    breadcrumbs: {
      navLabel: 'Breadcrumb',
      result: 'Result',
    },
  },
  home: {
    title: 'Run GEO & AEO Audit',
    description: 'Check how ready your site is for AI citation.',
    brandLabel: 'Brand name',
    brandPlaceholder: 'e.g. Northstar Legal',
    brandHint: 'Optional. Used as the site name in history.',
    urlLabel: 'Website URL',
    urlPlaceholder: 'https://example.com',
    urlHint: 'Paste your homepage or key landing page.',
    submitLabel: 'Run GEO & AEO Audit',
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
    dimensionLabel: 'Site readiness',
    dimensionUnmeasured: 'Not measured',
    impactLabels: {
      high: 'High impact',
      medium: 'Medium impact',
      low: 'Low impact',
    },
    gapsTitle: 'Top gaps',
    strengthsTitle: 'What’s working',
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
    invalidUrl: 'Enter a valid website URL, such as https://example.com.',
    unreachable:
      'Could not connect to this website. Check the URL, or try again later if the site is down. Some servers use an outdated HTTPS setup that Geo Lens cannot open.',
    timeout: 'The website took too long to respond. Try again in a moment.',
    http: 'The website returned an error ({{status}}). Check the URL and try again.',
    notHtml: 'That URL did not return a web page.',
    generic: 'Could not finish the audit. Try again.',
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
    gapsTitle: 'Gaps and the action plan',
    gapsBody:
      'Anything that costs points becomes a gap, sorted by impact (high, medium, low). Each gap says what is wrong in plain language and what to do next. The action plan is that same list in priority order — fix high-impact items first for the biggest lift.',
  },
};
