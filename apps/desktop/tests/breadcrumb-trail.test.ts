import { describe, expect, it } from 'vitest';
import { breadcrumbTrailForPath } from '../src/components/app-shell/breadcrumb-trail.js';

describe('breadcrumbTrailForPath', () => {
  it('returns no crumbs on home', () => {
    expect(breadcrumbTrailForPath('/')).toEqual([]);
  });

  it('links action plan back through result', () => {
    expect(breadcrumbTrailForPath('/action-plan')).toEqual([
      { labelKey: 'shell.home', to: '/' },
      { labelKey: 'shell.breadcrumbs.result', to: '/result' },
      { labelKey: 'actionPlan.title' },
    ]);
  });

  it('keeps guide and settings off the audit home trail', () => {
    expect(breadcrumbTrailForPath('/guide/mcp')).toEqual([
      { labelKey: 'guide.title', to: '/guide/scores' },
      { labelKey: 'guide.mcp.title' },
    ]);

    expect(breadcrumbTrailForPath('/settings/api-keys')).toEqual([
      { labelKey: 'settings.title', to: '/settings/general' },
      { labelKey: 'settings.sections.apiKeys' },
    ]);

    expect(breadcrumbTrailForPath('/history')).toEqual([
      { labelKey: 'history.title' },
    ]);
  });
});
