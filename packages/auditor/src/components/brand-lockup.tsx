'use client';

import type { AuditLinkComponent } from '#/types/audit-link.js';
import { cn } from '@geo-lens/ui';
import { AuditAnchor } from '#/components/audit-anchor.js';

export interface BrandLockupProps {
  brand: string;
  logoSrc: string;
  href?: string;
  linkComponent?: AuditLinkComponent;
  className?: string;
}

export function BrandLockup({
  brand,
  logoSrc,
  href,
  linkComponent: LinkComponent = AuditAnchor,
  className,
}: BrandLockupProps) {
  const content = (
    <>
      <img
        src={logoSrc}
        alt=""
        className="size-8 rounded-md"
      />
      <span className="font-display text-base font-semibold text-foreground">
        {brand}
      </span>
    </>
  );

  const lockupClassName = cn(
    'flex shrink-0 items-center gap-2 whitespace-nowrap',
    className,
  );

  if (!href) {
    return (
      <span className={lockupClassName}>
        {content}
      </span>
    );
  }

  return (
    <LinkComponent
      href={href}
      className={lockupClassName}
    >
      {content}
    </LinkComponent>
  );
}
