import type { AppLocale } from './types.js';
import {
  SegmentedControl,
  SegmentedControlItem,
} from '#/components/segmented-control/index.js';

export interface LocaleSwitcherProps {
  locale: AppLocale;
  onLocaleChange: (locale: AppLocale) => void;
  groupLabel: string;
  className?: string;
}

export function LocaleSwitcher({
  locale,
  onLocaleChange,
  groupLabel,
  className,
}: LocaleSwitcherProps) {
  return (
    <SegmentedControl groupLabel={groupLabel} className={className}>
      <SegmentedControlItem
        pressed={locale === 'en'}
        onClick={() => onLocaleChange('en')}
      >
        EN
      </SegmentedControlItem>
      <SegmentedControlItem
        pressed={locale === 'es'}
        onClick={() => onLocaleChange('es')}
      >
        ES
      </SegmentedControlItem>
    </SegmentedControl>
  );
}
