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
    continueLabel: string;
    step2Title: string;
    step2Description: string;
    includeAiLabel: string;
    brandLabel: string;
    brandPlaceholder: string;
    brandHint: string;
    brandRequired: string;
    regionLabel: string;
    regionPlaceholder: string;
    regionHint: string;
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
      probe: string;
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
    evidenceTitle: string;
    howScoresLink: string;
    actionPlanLabel: string;
    exportHtmlLabel: string;
    exportPdfLabel: string;
    reportTitle: string;
    reportScoreLabel: string;
    reportDimensionsTitle: string;
    dimensionUnmeasured: string;
    aiProbeKeysLink: string;
    evidence: {
      promptLabel: string;
      answerLabel: string;
      brandMentioned: string;
      brandNotMentioned: string;
      domainCited: string;
      domainNotCited: string;
    };
  };
  findings: {
    'ai-probe-empty': {
      problem: string;
      whatToDo: string;
    };
    'brand-not-mentioned': {
      problem: string;
      whatToDo: string;
    };
    'domain-not-cited': {
      problem: string;
      whatToDo: string;
    };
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
  auditError: string;
}
