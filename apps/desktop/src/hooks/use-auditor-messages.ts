import { getAuditorMessages } from '@geo-lens/auditor';
import { useSettingsStore } from '#/stores/settings-store.js';

export function useAuditorMessages() {
  const locale = useSettingsStore((state) => state.locale);
  return getAuditorMessages(locale);
}
