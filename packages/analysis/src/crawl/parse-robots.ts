export const AI_BOT_USER_AGENTS = [
  'GPTBot',
  'ChatGPT-User',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'PerplexityBot',
  'Bytespider',
  'CCBot',
  'Applebot-Extended',
] as const;

export type AiBotUserAgent = (typeof AI_BOT_USER_AGENTS)[number];

export interface RobotsBotPolicy {
  userAgent: AiBotUserAgent;
  hasExplicitRules: boolean;
  disallowAll: boolean;
}

export interface ParsedRobots {
  sitemaps: string[];
  wildcardDisallowAll: boolean;
  aiBots: RobotsBotPolicy[];
}

interface RobotGroup {
  userAgents: string[];
  disallowPaths: string[];
}

export function parseRobots(body: string): ParsedRobots {
  const groups: RobotGroup[] = [];
  const sitemaps: string[] = [];
  let current: RobotGroup | null = null;

  for (const rawLine of body.split(/\r?\n/)) {
    const line = rawLine.replace(/\s+#.*$/, '').trim();
    if (line.length === 0) {
      continue;
    }

    const separatorIndex = line.indexOf(':');
    if (separatorIndex === -1) {
      continue;
    }

    const field = line.slice(0, separatorIndex).trim().toLowerCase();
    const value = line.slice(separatorIndex + 1).trim();

    if (field === 'user-agent') {
      const agent = value.toLowerCase();
      if (!current || current.disallowPaths.length > 0 || current.userAgents.length === 0) {
        current = {
          userAgents: [agent],
          disallowPaths: [],
        };
        groups.push(current);
      } else {
        current.userAgents.push(agent);
      }
      continue;
    }

    if (field === 'disallow' && current) {
      current.disallowPaths.push(value);
      continue;
    }

    if (field === 'sitemap' && value.length > 0) {
      sitemaps.push(value);
    }
  }

  const wildcardDisallowAll = groupDisallowsAll(findGroup(groups, '*'));

  const aiBots = AI_BOT_USER_AGENTS.map((userAgent) => {
    const explicit = findGroup(groups, userAgent.toLowerCase());
    if (explicit) {
      return {
        userAgent,
        hasExplicitRules: true,
        disallowAll: groupDisallowsAll(explicit),
      };
    }

    return {
      userAgent,
      hasExplicitRules: false,
      disallowAll: wildcardDisallowAll,
    };
  });

  return {
    sitemaps,
    wildcardDisallowAll,
    aiBots,
  };
}

function findGroup(groups: RobotGroup[], userAgent: string): RobotGroup | null {
  return groups.find((group) => group.userAgents.includes(userAgent)) ?? null;
}

function groupDisallowsAll(group: RobotGroup | null): boolean {
  if (!group) {
    return false;
  }

  return group.disallowPaths.some((path) => path === '/' || path === '/*');
}
