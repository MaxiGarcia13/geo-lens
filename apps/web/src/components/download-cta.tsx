'use client';

import type { ReactNode } from 'react';
import type { DesktopDownloads } from '#/utils/desktop-downloads.js';
import { Button } from '@geo-lens/ui';
import { Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  detectDesktopOs,
  downloadHrefForOs,
} from '#/utils/desktop-downloads.js';

export interface DownloadCtaProps {
  downloads: DesktopDownloads;
  label: string;
  size?: 'default' | 'sm' | 'lg';
  variant?: 'default' | 'outline';
  icon?: boolean;
}

const DOWNLOAD_ICON: ReactNode = <Download aria-hidden="true" />;

export function DownloadCta({
  downloads,
  label,
  size = 'default',
  variant = 'default',
  icon = false,
}: DownloadCtaProps) {
  const [href, setHref] = useState(downloads.fallback);

  useEffect(() => {
    const platform = navigator.userAgentData?.platform ?? navigator.platform;
    const os = detectDesktopOs(navigator.userAgent, platform);
    setHref(downloadHrefForOs(downloads, os));
  }, [downloads]);

  return (
    <Button asChild size={size} variant={variant} className="w-fit">
      <a href={href}>
        {icon ? DOWNLOAD_ICON : null}
        {label}
      </a>
    </Button>
  );
}

declare global {
  interface Navigator {
    userAgentData?: {
      platform?: string;
    };
  }
}
