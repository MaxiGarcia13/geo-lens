export interface DesktopMessages {
  shell: {
    brand: string;
    home: string;
    history: string;
    guide: string;
    settings: string;
    mcpStatus: string;
    sqliteStatus: string;
    localeGroup: string;
    back: string;
    breadcrumbs: {
      navLabel: string;
      result: string;
    };
  };
  home: {
    title: string;
    description: string;
    urlLabel: string;
    urlPlaceholder: string;
    urlHint: string;
    includeAiTitle: string;
    includeAiDescription: string;
    keysReadyOne: string;
    keysReadyOther: string;
    setupKeysHint: string;
    manageKeysHint: string;
    manageKeysLink: string;
    brandLabel: string;
    brandPlaceholder: string;
    brandHint: string;
    aiInsightsHint: string;
    submitLabel: string;
    recentTitle: string;
    viewHistory: string;
    recentEmpty: string;
    colBrand: string;
    colScore: string;
    colChecked: string;
    colAction: string;
    scoreValue: string;
    openLabel: string;
  };
  analyzing: {
    title: string;
    description: string;
    steps: {
      crawl: string;
      score: string;
      brief: string;
    };
  };
  result: {
    bandLabels: {
      good: string;
      warn: string;
      bad: string;
    };
    dimensionLabels: {
      'site-readiness': string;
      'ai-visibility': string;
    };
    impactLabels: {
      high: string;
      medium: string;
      low: string;
    };
    gapsTitle: string;
    strengthsTitle: string;
    howScoresLink: string;
    exportHtmlLabel: string;
    exportPdfLabel: string;
    exportErrorLabel: string;
    reportTitle: string;
    reportScoreLabel: string;
    reportDimensionsTitle: string;
    dimensionUnmeasured: string;
    aiProbeKeysLink: string;
    brief: {
      title: string;
      description: string;
      categoryLabel: string;
      audienceLabel: string;
      locationLabel: string;
      locationUnknown: string;
      positioning: {
        match: string;
        partial: string;
        mismatch: string;
      };
      offeringsTitle: string;
      claimsTitle: string;
      answersTitle: string;
      missingTitle: string;
    };
    tryYourself: {
      title: string;
      description: string;
      copyLabel: string;
      copiedLabel: string;
      openIn: string;
      missingCategory: string;
      missingCategoryExport: string;
    };
  };
  verdicts: {
    site: {
      good: string;
      warn: string;
      bad: string;
    };
    compositeStrong: string;
    compositeSiteAhead: string;
    compositeAiAhead: string;
  };
  findings: {
    'ai-probe-empty': { problem: string; whatToDo: string };
    'ai-category-missing': { problem: string; whatToDo: string };
    'brand-absent-from-category': { problem: string; whatToDo: string };
    'competitors-outrank-brand': { problem: string; whatToDo: string };
    'domain-not-cited': { problem: string; whatToDo: string };
    'page-text-thin': { problem: string; whatToDo: string };
    'page-brief-missing-info': { problem: string; whatToDo: string };
    'positioning-mismatch': { problem: string; whatToDo: string };
    'positioning-partial': { problem: string; whatToDo: string };
    'missing-title': { problem: string; whatToDo: string };
    'title-too-short': { problem: string; whatToDo: string };
    'title-too-long': { problem: string; whatToDo: string };
    'title': { problem: string; whatToDo: string };
    'missing-meta-description': { problem: string; whatToDo: string };
    'meta-description-too-short': { problem: string; whatToDo: string };
    'meta-description': { problem: string; whatToDo: string };
    'missing-h1': { problem: string; whatToDo: string };
    'multiple-h1': { problem: string; whatToDo: string };
    'h1': { problem: string; whatToDo: string };
    'missing-robots-txt': { problem: string; whatToDo: string };
    'robots-txt': { problem: string; whatToDo: string };
    'ai-bots-unknown': { problem: string; whatToDo: string };
    'ai-bots-blocked': { problem: string; whatToDo: string };
    'ai-bots-partially-blocked': { problem: string; whatToDo: string };
    'ai-bots': { problem: string; whatToDo: string };
    'missing-json-ld': { problem: string; whatToDo: string };
    'json-ld-weak-types': { problem: string; whatToDo: string };
    'json-ld': { problem: string; whatToDo: string };
    'missing-llms-txt': { problem: string; whatToDo: string };
    'llms-txt-too-thin': { problem: string; whatToDo: string };
    'llms-txt': { problem: string; whatToDo: string };
  };
  actionPlan: {
    title: string;
    description: string;
    empty: string;
    impactLabels: {
      high: string;
      medium: string;
      low: string;
    };
  };
  history: {
    title: string;
    description: string;
    empty: string;
    bandLabels: {
      good: string;
      warn: string;
      bad: string;
    };
  };
  guide: {
    title: string;
    description: string;
    navLabel: string;
    scores: {
      title: string;
      intro: string;
      siteReadiness: {
        title: string;
        body: string;
        checks: string[];
      };
      aiVisibility: {
        title: string;
        body: string;
        steps: string[];
      };
      overall: {
        title: string;
        body: string;
      };
      gaps: {
        title: string;
        body: string;
      };
    };
    mcp: {
      title: string;
      intro: string;
      providers: Array<{
        name: string;
        body: string;
      }>;
      copyLabel: string;
      copiedLabel: string;
      copyErrorLabel: string;
    };
    keys: {
      title: string;
      body: string;
    };
  };
  settings: {
    title: string;
    description: string;
    navLabel: string;
    sections: {
      general: string;
      appearance: string;
      apiKeys: string;
    };
    generalDescription: string;
    appearanceDescription: string;
    languageLabel: string;
    languageGroupLabel: string;
    themeLabel: string;
    themeGroup: string;
    themeLight: string;
    themeDark: string;
    openaiKeyLabel: string;
    anthropicKeyLabel: string;
    geminiKeyLabel: string;
    grokKeyLabel: string;
    groqKeyLabel: string;
    openRouterKeyLabel: string;
    openaiKeyPlaceholder: string;
    anthropicKeyPlaceholder: string;
    geminiKeyPlaceholder: string;
    grokKeyPlaceholder: string;
    groqKeyPlaceholder: string;
    openRouterKeyPlaceholder: string;
    saveLabel: string;
    savedLabel: string;
    saveErrorLabel: string;
  };
  bandLabels: {
    good: string;
    warn: string;
    bad: string;
  };
  dimensionLabels: {
    'site-readiness': string;
    'ai-visibility': string;
  };
  impactLabels: {
    high: string;
    medium: string;
    low: string;
  };
  auditErrors: {
    invalidUrl: string;
    unreachable: string;
    timeout: string;
    http: string;
    notHtml: string;
    saveFailed: string;
    generic: string;
  };
}
