export interface LandingMessages {
  meta: {
    title: string;
    description: string;
  };
  header: {
    localeGroup: string;
    themeGroup: string;
    themeLight: string;
    themeDark: string;
    navLabel: string;
    navHow: string;
    navDesktop: string;
    downloadCta: string;
  };
  hero: {
    tag: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    meta: string;
  };
  preview: {
    brand: string;
    url: string;
    status: string;
    scoreLabel: string;
    maxLabel: string;
    briefLabel: string;
    briefValue: string;
    gapsTitle: string;
    gapReady: string;
    gapMissing: string;
    topAction: string;
    cta: string;
  };
  bento: {
    clarityTitle: string;
    clarityBody: string;
    readinessTitle: string;
    readinessBody: string;
    briefTitle: string;
    briefBody: string;
    desktopTitle: string;
    desktopBody: string;
    sqliteTitle: string;
    sqliteBody: string;
  };
  banner: {
    title: string;
    description: string;
    cta: string;
  };
  footer: {
    tag: string;
    desktop: string;
    mcp: string;
    github: string;
  };
}
