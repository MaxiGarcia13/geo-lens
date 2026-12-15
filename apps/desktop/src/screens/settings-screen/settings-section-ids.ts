export const SETTINGS_SECTION_IDS = ['general', 'appearance', 'api-keys'] as const;

export type SettingsSectionId = (typeof SETTINGS_SECTION_IDS)[number];
