import type { Finding, Impact } from '@geo-lens/shared';
import type { SiteReadinessInput } from './site-readiness-input.js';

export interface CheckResult {
  id: string;
  points: number;
  maxPoints: number;
  finding: Omit<Finding, 'dimensionId' | 'status'> | null;
}

const USEFUL_SCHEMA_TYPES = new Set([
  'Organization',
  'LocalBusiness',
  'WebSite',
  'WebPage',
  'Article',
  'BlogPosting',
  'FAQPage',
  'Product',
  'Person',
  'BreadcrumbList',
]);

const PRIORITY_AI_BOTS = new Set([
  'GPTBot',
  'ClaudeBot',
  'Google-Extended',
  'PerplexityBot',
]);

export function runSiteReadinessChecks(input: SiteReadinessInput): CheckResult[] {
  return [
    checkTitle(input),
    checkMetaDescription(input),
    checkH1(input),
    checkRobotsPresent(input),
    checkAiBots(input),
    checkJsonLd(input),
    checkLlmsTxt(input),
  ];
}

function checkTitle(input: SiteReadinessInput): CheckResult {
  const title = input.meta.title;
  if (title == null) {
    return fail('missing-title', 10, 'high', {
      problem: 'The page has no title tag.',
      whatToDo: 'Add a clear, unique <title> that names the brand and page topic.',
    });
  }

  if (title.length < 5) {
    return partial('title-too-short', 10, 4, 'medium', {
      problem: 'The page title is too short to be useful for AI citation.',
      whatToDo: 'Expand the title to describe the brand and page in plain language.',
    });
  }

  if (title.length > 70) {
    return partial('title-too-long', 10, 6, 'low', {
      problem: 'The page title is very long and may be truncated in answers.',
      whatToDo: 'Shorten the title to roughly 50–60 characters while keeping the brand.',
    });
  }

  return pass('title', 10, {
    problem: 'Page has a clear title tag.',
    whatToDo: 'Keep the title unique and descriptive so AI systems can name the page accurately.',
  });
}

function checkMetaDescription(input: SiteReadinessInput): CheckResult {
  const description = input.meta.metaDescription;
  if (description == null) {
    return fail('missing-meta-description', 10, 'high', {
      problem: 'The page has no meta description.',
      whatToDo: 'Add a meta description that summarizes what the page offers in one or two sentences.',
    });
  }

  if (description.length < 40) {
    return partial('meta-description-too-short', 10, 5, 'medium', {
      problem: 'The meta description is too short to explain the page.',
      whatToDo: 'Write a fuller description (about 120–160 characters) that AI systems can quote.',
    });
  }

  return pass('meta-description', 10, {
    problem: 'Page has a useful meta description.',
    whatToDo: 'Keep it as a plain-language summary AI systems can quote when citing the page.',
  });
}

function checkH1(input: SiteReadinessInput): CheckResult {
  const count = input.meta.h1.length;
  if (count === 0) {
    return fail('missing-h1', 10, 'high', {
      problem: 'The page has no H1 heading.',
      whatToDo: 'Add one primary H1 that states the main topic of the page.',
    });
  }

  if (count > 1) {
    return partial('multiple-h1', 10, 6, 'low', {
      problem: 'The page has multiple H1 headings.',
      whatToDo: 'Keep a single H1 for the main topic and demote other headings to H2/H3.',
    });
  }

  return pass('h1', 10, {
    problem: 'Page has a single clear H1.',
    whatToDo: 'Keep one primary heading so the main topic stays unambiguous for citation.',
  });
}

function checkRobotsPresent(input: SiteReadinessInput): CheckResult {
  if (!input.signals.robots.present) {
    return fail('missing-robots-txt', 10, 'medium', {
      problem: 'No robots.txt was found at the site origin.',
      whatToDo:
        'Publish a robots.txt and allow reputable AI crawlers (GPTBot, ClaudeBot, Google-Extended, PerplexityBot) unless you intentionally block them.',
    });
  }

  return pass('robots-txt', 10, {
    problem: 'robots.txt is published at the site origin.',
    whatToDo: 'Keep it available so crawlers know how to treat AI bot access.',
  });
}

function checkAiBots(input: SiteReadinessInput): CheckResult {
  // Missing robots.txt is already a gap. Crawlers default to allow, so do not
  // add a second "could not verify AI bots" card or withhold those points.
  if (!input.signals.robots.present) {
    return {
      id: 'ai-bots',
      points: 20,
      maxPoints: 20,
      finding: null,
    };
  }

  const parsed = input.signals.robots.parsed;
  if (parsed == null) {
    return partial('ai-bots-unknown', 20, 8, 'medium', {
      problem: 'AI crawler access could not be verified from robots.txt.',
      whatToDo: 'Add robots.txt rules that explicitly allow the AI bots you want to be cited by.',
    });
  }

  const blocked = parsed.aiBots.filter(
    (bot) => PRIORITY_AI_BOTS.has(bot.userAgent) && bot.disallowAll,
  );

  if (blocked.length === 0) {
    return pass('ai-bots', 20, {
      problem: 'Major AI crawlers are not blocked in robots.txt.',
      whatToDo: 'Keep GPTBot, ClaudeBot, Google-Extended, and PerplexityBot allowed unless you have a deliberate reason to block them.',
    });
  }

  const names = blocked.map((bot) => bot.userAgent).join(', ');
  if (blocked.length >= 3 || parsed.wildcardDisallowAll) {
    return fail('ai-bots-blocked', 20, 'high', {
      problem: `Major AI crawlers are blocked in robots.txt (${names}).`,
      whatToDo: 'Allow GPTBot, ClaudeBot, Google-Extended, and PerplexityBot unless you have a deliberate reason to block them.',
    });
  }

  return partial('ai-bots-partially-blocked', 20, 10, 'high', {
    problem: `Some AI crawlers are blocked in robots.txt (${names}).`,
    whatToDo: 'Review Disallow rules for AI bots and allow the engines that should discover your brand.',
  });
}

function checkJsonLd(input: SiteReadinessInput): CheckResult {
  const { jsonLd } = input.signals;
  const validBlocks = jsonLd.blocks.filter((block) => block.parseError == null);
  if (validBlocks.length === 0) {
    return fail('missing-json-ld', 20, 'medium', {
      problem: 'No valid JSON-LD structured data was found on the page.',
      whatToDo: 'Add schema.org JSON-LD (for example Organization or WebSite) so AI systems can understand the entity.',
    });
  }

  const usefulTypes = jsonLd.types.filter((type) => USEFUL_SCHEMA_TYPES.has(type));
  if (usefulTypes.length === 0) {
    return partial('json-ld-weak-types', 20, 10, 'low', {
      problem: 'JSON-LD is present but lacks common entity types AI systems recognize.',
      whatToDo: 'Include schema types such as Organization, WebSite, Article, or FAQPage.',
    });
  }

  return pass('json-ld', 20, {
    problem: 'Page includes useful JSON-LD structured data.',
    whatToDo: 'Keep entity types like Organization or WebSite so AI systems can understand the brand.',
  });
}

function checkLlmsTxt(input: SiteReadinessInput): CheckResult {
  const { llmsTxt } = input.signals;
  if (!llmsTxt.present || llmsTxt.body == null) {
    return fail('missing-llms-txt', 20, 'medium', {
      problem: 'No llms.txt file was found at the site origin.',
      whatToDo: 'Add an /llms.txt file that summarizes your brand and points AI systems to key pages.',
    });
  }

  const trimmed = llmsTxt.body.trim();
  if (trimmed.length < 40) {
    return partial('llms-txt-too-thin', 20, 8, 'low', {
      problem: 'llms.txt exists but has very little useful content.',
      whatToDo: 'Expand llms.txt with a short brand summary and links to important docs or pages.',
    });
  }

  return pass('llms-txt', 20, {
    problem: 'llms.txt is present with useful content.',
    whatToDo: 'Keep the brand summary and key links up to date for AI crawlers.',
  });
}

function pass(
  id: string,
  maxPoints: number,
  copy: Pick<Finding, 'problem' | 'whatToDo'>,
): CheckResult {
  return {
    id,
    points: maxPoints,
    maxPoints,
    finding: {
      id,
      impact: 'low',
      kind: 'pass',
      problem: copy.problem,
      whatToDo: copy.whatToDo,
    },
  };
}

function fail(
  id: string,
  maxPoints: number,
  impact: Impact,
  copy: Pick<Finding, 'problem' | 'whatToDo'>,
): CheckResult {
  return {
    id,
    points: 0,
    maxPoints,
    finding: {
      id,
      impact,
      kind: 'gap',
      problem: copy.problem,
      whatToDo: copy.whatToDo,
    },
  };
}

function partial(
  id: string,
  maxPoints: number,
  points: number,
  impact: Impact,
  copy: Pick<Finding, 'problem' | 'whatToDo'>,
): CheckResult {
  return {
    id,
    points,
    maxPoints,
    finding: {
      id,
      impact,
      kind: 'gap',
      problem: copy.problem,
      whatToDo: copy.whatToDo,
    },
  };
}
