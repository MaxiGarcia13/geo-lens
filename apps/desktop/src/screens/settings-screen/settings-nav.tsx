import type { SettingsSectionId } from './settings-section-ids.js';
import { cn } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router';
import { SETTINGS_SECTION_IDS } from './settings-section-ids.js';

const SECTION_LABEL_KEYS = {
  'general': 'settings.sections.general',
  'appearance': 'settings.sections.appearance',
  'api-keys': 'settings.sections.apiKeys',
} as const satisfies Record<SettingsSectionId, string>;

export interface SettingsNavProps {
  className?: string;
}

export function SettingsNav({ className }: SettingsNavProps) {
  const { t } = useTranslation();

  return (
    <nav
      aria-label={t('settings.navLabel')}
      className={cn('flex w-56 shrink-0 flex-col gap-2', className)}
    >
      <p className="px-4 font-display text-sm font-semibold text-foreground">
        {t('settings.title')}
      </p>
      <ul className="flex flex-col gap-1">
        {SETTINGS_SECTION_IDS.map((sectionId) => (
          <li key={sectionId}>
            <NavLink
              to={`/settings/${sectionId}`}
              className={({ isActive }) => cn(
                'flex w-full rounded-md px-4 py-2 text-left text-sm transition-colors duration-100 ease-out',
                isActive
                  ? 'bg-muted font-medium text-foreground'
                  : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
              )}
            >
              {t(SECTION_LABEL_KEYS[sectionId])}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
