'use client';

import type { WebLocale } from '#/i18n/locales.js';
import { SegmentedControl, SegmentedControlItem } from '@geo-lens/ui';
import { usePathname, useRouter } from 'next/navigation';
import { WEB_LOCALES } from '#/i18n/locales.js';

export interface LocaleSwitcherProps {
  locale: WebLocale;
  groupLabel: string;
}

export function LocaleSwitcher({ locale, groupLabel }: LocaleSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(nextLocale: WebLocale) {
    const segments = pathname.split('/');
    segments[1] = nextLocale;
    router.push(segments.join('/') || `/${nextLocale}`);
  }

  return (
    <SegmentedControl groupLabel={groupLabel} className="w-fit">
      {WEB_LOCALES.map((entry) => (
        <SegmentedControlItem
          key={entry}
          pressed={locale === entry}
          onClick={() => switchLocale(entry)}
        >
          {entry.toUpperCase()}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}
