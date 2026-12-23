import type { WebLocale } from '#/i18n/locales.js';
import type { LandingMessages } from '#/i18n/types.js';
import type { DesktopDownloads } from '#/utils/desktop-downloads.js';
import appIcon from '@geo-lens/ui/icons/app-icon.png';
import { DownloadCta } from '#/components/download-cta.js';
import { LocaleSwitcher } from '#/components/locale-switcher.js';
import { ThemeSwitcher } from '#/components/theme-switcher.js';
import { WebCta } from '#/components/web-cta.js';
import { auditHomePath } from '#/utils/audit-paths.js';
import { imageSrc } from '#/utils/image-src.js';

export interface LandingHeaderProps {
  locale: WebLocale;
  messages: LandingMessages;
  downloads: DesktopDownloads;
}

export function LandingHeader({ locale, messages, downloads }: LandingHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-card">
      <div className="mx-auto flex w-full max-w-280 flex-col gap-4 px-6 py-4 md:min-h-16 md:flex-row md:flex-wrap md:items-center md:justify-between md:py-2 lg:px-8">
        <div className="flex items-center justify-between gap-4 md:justify-start md:gap-8">
          <a href={`/${locale}`} className="flex items-center gap-2">
            <img
              src={imageSrc(appIcon)}
              alt=""
              className="size-8 rounded-md"
            />
            <span className="font-display text-base font-semibold text-foreground">
              Geo Lens
            </span>
          </a>
          <nav
            aria-label={messages.header.navLabel}
            className="hidden items-center gap-6 md:flex"
          >
            <a
              href="#how-it-works"
              className="text-sm font-semibold text-muted-foreground transition-colors duration-100 hover:text-primary"
            >
              {messages.header.navHow}
            </a>
            <a
              href="#desktop-mcp"
              className="text-sm font-semibold text-muted-foreground transition-colors duration-100 hover:text-primary"
            >
              {messages.header.navDesktop}
            </a>
            <a
              href={auditHomePath(locale)}
              className="text-sm font-semibold text-muted-foreground transition-colors duration-100 hover:text-primary"
            >
              {messages.header.navWeb}
            </a>
          </nav>
          <div className="md:hidden">
            <WebCta href={auditHomePath(locale)} label={messages.header.openWebCta} size="sm" />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <LocaleSwitcher
            locale={locale}
            groupLabel={messages.header.localeGroup}
          />
          <ThemeSwitcher
            groupLabel={messages.header.themeGroup}
            lightLabel={messages.header.themeLight}
            darkLabel={messages.header.themeDark}
          />
          <div className="hidden items-center gap-2 md:flex">
            <DownloadCta
              downloads={downloads}
              label={messages.header.downloadCta}
              variant="outline"
            />
            <WebCta href={auditHomePath(locale)} label={messages.header.openWebCta} />
          </div>
        </div>
      </div>
    </header>
  );
}
