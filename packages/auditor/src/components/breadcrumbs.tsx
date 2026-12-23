'use client';

import type { AuditLinkComponent } from '#/types/audit-link.js';
import type { BreadcrumbItem } from '#/types/breadcrumb-item.js';
import { cn } from '@geo-lens/ui';
import { ChevronRight } from 'lucide-react';
import { AuditAnchor } from '#/components/audit-anchor.js';

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  navLabel: string;
  linkComponent?: AuditLinkComponent;
  className?: string;
}

export function Breadcrumbs({
  items,
  navLabel,
  linkComponent: LinkComponent = AuditAnchor,
  className,
}: BreadcrumbsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label={navLabel}
      className={cn('min-w-0', className)}
    >
      <ol className="flex min-w-0 flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li key={`${item.label}-${item.href ?? 'current'}`} className="flex items-center gap-2">
              {index > 0
                ? (
                    <ChevronRight
                      aria-hidden
                      className="size-4 shrink-0 text-muted-foreground"
                    />
                  )
                : null}
              {item.href && !isCurrent
                ? (
                    <LinkComponent
                      href={item.href}
                      className="truncate text-sm text-muted-foreground transition-colors duration-100 ease-out hover:text-foreground"
                    >
                      {item.label}
                    </LinkComponent>
                  )
                : (
                    <span
                      aria-current={isCurrent ? 'page' : undefined}
                      className="truncate text-sm font-medium text-foreground"
                    >
                      {item.label}
                    </span>
                  )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
