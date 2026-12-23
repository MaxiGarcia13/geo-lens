'use client';

import type { ReactNode } from 'react';
import type { WebLocale } from '#/i18n/locales.js';
import { useEffect } from 'react';

export interface LocaleDocumentProps {
  locale: WebLocale;
  children: ReactNode;
}

export function LocaleDocument({ locale, children }: LocaleDocumentProps) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return children;
}
