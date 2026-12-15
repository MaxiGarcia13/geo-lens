export function siteOriginUrl(pageUrl: string): string {
  return new URL(pageUrl).origin;
}

export function robotsTxtUrl(pageUrl: string): string {
  return `${siteOriginUrl(pageUrl)}/robots.txt`;
}

export function llmsTxtUrl(pageUrl: string): string {
  return `${siteOriginUrl(pageUrl)}/llms.txt`;
}
