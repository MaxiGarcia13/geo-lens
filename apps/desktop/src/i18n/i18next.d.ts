import type { DesktopMessages } from './types.js';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: {
      translation: DesktopMessages;
    };
  }
}
