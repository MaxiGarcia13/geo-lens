const SECOND_MS = 1000;
const MINUTE_MS = 60 * SECOND_MS;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

export function formatRelativeTime(
  isoTimestamp: string,
  locale: string,
  nowMs: number = Date.now(),
): string {
  const thenMs = new Date(isoTimestamp).getTime();
  if (Number.isNaN(thenMs)) {
    return '';
  }

  const deltaMs = thenMs - nowMs;
  const absMs = Math.abs(deltaMs);
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  if (absMs < MINUTE_MS) {
    return formatter.format(Math.round(deltaMs / SECOND_MS), 'second');
  }

  if (absMs < HOUR_MS) {
    return formatter.format(Math.round(deltaMs / MINUTE_MS), 'minute');
  }

  if (absMs < DAY_MS * 2) {
    return formatter.format(Math.round(deltaMs / HOUR_MS), 'hour');
  }

  return formatter.format(Math.round(deltaMs / DAY_MS), 'day');
}
