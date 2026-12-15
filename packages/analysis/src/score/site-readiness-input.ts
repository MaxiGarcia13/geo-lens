import type { SiteSignals } from '../crawl/collect-site-signals.js';
import type { PageMeta } from '../crawl/extract-page-meta.js';

export interface SiteReadinessInput {
  meta: PageMeta;
  signals: SiteSignals;
}
