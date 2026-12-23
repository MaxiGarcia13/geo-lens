import type { WebLocale } from '#/i18n/locales.js';
import type { LandingMessages } from '#/i18n/types.js';
import appIcon from '@geo-lens/ui/icons/app-icon.png';
import { auditHomePath } from '#/utils/audit-paths.js';
import { GITHUB_REPO_URL } from '#/utils/github-url.js';
import { imageSrc } from '#/utils/image-src.js';

export interface LandingFooterProps {
  locale: WebLocale;
  messages: LandingMessages;
}

export function LandingFooter({ locale, messages }: LandingFooterProps) {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex w-full max-w-280 flex-wrap items-center justify-between gap-4 px-6 py-6 lg:px-8">
        <div className="flex items-center gap-2">
          <img
            src={imageSrc(appIcon)}
            alt=""
            className="size-4 rounded-md"
          />
          <span className="text-sm font-semibold text-foreground">Geo Lens</span>
          <span className="text-xs text-muted-foreground">{messages.footer.tag}</span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="#desktop-mcp"
            className="text-xs text-muted-foreground hover:text-primary"
          >
            {messages.footer.desktop}
          </a>
          <a
            href={auditHomePath(locale)}
            className="text-xs text-muted-foreground hover:text-primary"
          >
            {messages.footer.web}
          </a>
          <a
            href={GITHUB_REPO_URL}
            rel="noreferrer"
            target="_blank"
            className="text-xs text-muted-foreground hover:text-primary"
          >
            {messages.footer.github}
          </a>
          <span className="font-mono text-xs text-muted-foreground">
            {messages.footer.mcp}
          </span>
        </div>
      </div>
    </footer>
  );
}
