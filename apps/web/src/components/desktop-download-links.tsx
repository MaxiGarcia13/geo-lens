import type { LandingMessages } from '#/i18n/types.js';
import type { DesktopDownloads } from '#/utils/desktop-downloads.js';

export interface DesktopDownloadLinksProps {
  downloads: DesktopDownloads;
  messages: LandingMessages;
}

export function DesktopDownloadLinks({
  downloads,
  messages,
}: DesktopDownloadLinksProps) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <a
        href={downloads.macos}
        className="text-sm font-semibold text-muted-foreground transition-colors duration-100 hover:text-primary"
      >
        {messages.downloads.macos}
      </a>
      <a
        href={downloads.windows}
        className="text-sm font-semibold text-muted-foreground transition-colors duration-100 hover:text-primary"
      >
        {messages.downloads.windows}
      </a>
      <a
        href={downloads.linux}
        className="text-sm font-semibold text-muted-foreground transition-colors duration-100 hover:text-primary"
      >
        {messages.downloads.linux}
      </a>
    </div>
  );
}
