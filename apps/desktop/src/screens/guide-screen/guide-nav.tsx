import type { GuideSectionId } from './guide-section-ids.js';
import { cn } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router';
import { GUIDE_SECTION_IDS } from './guide-section-ids.js';

const SECTION_LABEL_KEYS = {
  scores: 'guide.scores.title',
  mcp: 'guide.mcp.title',
  keys: 'guide.keys.title',
} as const satisfies Record<GuideSectionId, string>;

export interface GuideNavProps {
  className?: string;
}

export function GuideNav({ className }: GuideNavProps) {
  const { t } = useTranslation();
  const location = useLocation();

  return (
    <nav
      aria-label={t('guide.navLabel')}
      className={cn('flex w-56 shrink-0 flex-col gap-2', className)}
    >
      <p className="px-4 font-display text-sm font-semibold text-foreground">
        {t('guide.title')}
      </p>
      <ul className="flex flex-col gap-1">
        {GUIDE_SECTION_IDS.map((sectionId) => (
          <li key={sectionId}>
            <NavLink
              to={`/guide/${sectionId}`}
              state={location.state}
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
