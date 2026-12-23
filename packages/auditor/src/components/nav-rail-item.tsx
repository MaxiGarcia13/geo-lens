'use client';

import type { ReactNode } from 'react';
import type { AuditLinkComponent } from '#/types/audit-link.js';
import { Button, cn } from '@geo-lens/ui';
import { AuditAnchor } from '#/components/audit-anchor.js';

export interface NavRailItemProps {
  label: string;
  active: boolean;
  icon: ReactNode;
  href?: string;
  onClick?: () => void;
  linkComponent?: AuditLinkComponent;
}

export function NavRailItem({
  label,
  active,
  icon,
  href,
  onClick,
  linkComponent: LinkComponent = AuditAnchor,
}: NavRailItemProps) {
  const className = cn(!active && 'text-muted-foreground hover:bg-muted hover:text-foreground');

  if (href) {
    return (
      <Button
        asChild
        variant={active ? 'default' : 'ghost'}
        size="icon"
        className={className}
      >
        <LinkComponent
          href={href}
          title={label}
          aria-label={label}
          aria-current={active ? 'page' : undefined}
        >
          {icon}
        </LinkComponent>
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant={active ? 'default' : 'ghost'}
      size="icon"
      title={label}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      className={className}
      onClick={onClick}
    >
      {icon}
    </Button>
  );
}
