export interface DesktopMessages {
  shell: {
    brand: string;
    home: string;
    history: string;
    settings: string;
    mcpStatus: string;
    sqliteStatus: string;
    localeGroup: string;
  };
  home: {
    title: string;
    description: string;
    brandLabel: string;
    brandPlaceholder: string;
    urlLabel: string;
    urlPlaceholder: string;
    includeAiLabel: string;
    submitLabel: string;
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
    actionPlanLabel: string;
    exportHtmlLabel: string;
    exportPdfLabel: string;
    reportTitle: string;
    reportScoreLabel: string;
    reportDimensionsTitle: string;
    evidence: {
      promptLabel: string;
      answerLabel: string;
      brandMentioned: string;
      brandNotMentioned: string;
      domainCited: string;
      domainNotCited: string;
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
  settings: {
    title: string;
    description: string;
    languageLabel: string;
    languageGroupLabel: string;
    openaiKeyLabel: string;
    anthropicKeyLabel: string;
    openaiKeyPlaceholder: string;
    anthropicKeyPlaceholder: string;
    modelLabel: string;
    modelPlaceholder: string;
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
