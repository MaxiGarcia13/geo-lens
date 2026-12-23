import type { ReactNode } from 'react';
import { Button } from '@geo-lens/ui';
import { Download, ExternalLink, Radar } from 'lucide-react';
import { GITHUB_REPO_URL } from '#/utils/github-url.js';

export type GithubCtaIcon = 'download' | 'radar' | 'external';

export interface GithubCtaProps {
  label: string;
  size?: 'default' | 'sm' | 'lg';
  variant?: 'default' | 'outline';
  icon?: GithubCtaIcon;
}

const CTA_ICONS: Record<GithubCtaIcon, ReactNode> = {
  download: <Download aria-hidden="true" />,
  radar: <Radar aria-hidden="true" />,
  external: <ExternalLink aria-hidden="true" />,
};

export function GithubCta({
  label,
  size = 'default',
  variant = 'default',
  icon,
}: GithubCtaProps) {
  return (
    <Button asChild size={size} variant={variant} className="w-fit">
      <a href={GITHUB_REPO_URL} rel="noreferrer" target="_blank">
        {icon ? CTA_ICONS[icon] : null}
        {label}
      </a>
    </Button>
  );
}
