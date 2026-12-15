export const APP_NAV_IDS = ['home', 'history', 'guide', 'settings'] as const;

export type AppNavId = (typeof APP_NAV_IDS)[number];
