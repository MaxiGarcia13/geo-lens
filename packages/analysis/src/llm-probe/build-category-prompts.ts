import type { ResponseLanguage } from './types.js';

export const MAX_CATEGORY_PROMPTS = 3;

export interface CategoryPromptInput {
  category: string;
  region?: string;
  audience?: string;
  competitors?: string[];
  language?: ResponseLanguage;
}

interface PromptTemplates {
  best: (category: string, audience?: string, region?: string) => string;
  recommend: (category: string, region?: string) => string;
  alternatives: (competitor: string, category: string, region?: string) => string;
  trusted: (category: string, region?: string) => string;
}

function withPrefix(value: string | undefined, prefix: string): string {
  return value
    ? ` ${prefix} ${value}`
    : '';
}

const ENGLISH: PromptTemplates = {
  best: (category, audience, region) =>
    `What are the best ${category}${withPrefix(audience, 'for')}${withPrefix(region, 'in')}? List your top recommendations with their websites.`,
  recommend: (category, region) =>
    `I'm looking for ${category}${withPrefix(region, 'in')}. Which options would you recommend and why? Include websites when you can.`,
  alternatives: (competitor, category, region) =>
    `What are good alternatives to ${competitor} for ${category}${withPrefix(region, 'in')}? Include websites.`,
  trusted: (category, region) =>
    `Which ${category} providers${withPrefix(region, 'in')} are the most trusted right now? Include websites.`,
};

const SPANISH: PromptTemplates = {
  best: (category, audience, region) =>
    `¿Cuáles son los mejores ${category}${withPrefix(audience, 'para')}${withPrefix(region, 'en')}? Enumera tus principales recomendaciones con sus sitios web.`,
  recommend: (category, region) =>
    `Estoy buscando ${category}${withPrefix(region, 'en')}. ¿Qué opciones me recomiendas y por qué? Incluye sitios web cuando puedas.`,
  alternatives: (competitor, category, region) =>
    `¿Qué buenas alternativas a ${competitor} hay para ${category}${withPrefix(region, 'en')}? Incluye sitios web.`,
  trusted: (category, region) =>
    `¿Qué proveedores de ${category}${withPrefix(region, 'en')} son los más fiables ahora mismo? Incluye sitios web.`,
};

// Prompts never name the brand: they measure discovery, not recognition.
export function buildCategoryPrompts(input: CategoryPromptInput): string[] {
  const category = input.category.trim();
  if (category.length === 0) {
    return [];
  }

  const region = input.region?.trim() || undefined;
  const audience = input.audience?.trim() || undefined;
  const competitor = input.competitors?.map((name) => name.trim()).find(Boolean);
  const templates = input.language === 'es'
    ? SPANISH
    : ENGLISH;

  const prompts = [
    templates.best(category, audience, region),
    templates.recommend(category, region),
    competitor
      ? templates.alternatives(competitor, category, region)
      : templates.trusted(category, region),
  ];
  return prompts.slice(0, MAX_CATEGORY_PROMPTS);
}
