import { cn } from '@geo-lens/ui';
import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router';
import { breadcrumbTrailForPath } from './breadcrumb-trail.js';

export interface BreadcrumbsProps {
  className?: string;
}

export function Breadcrumbs({ className }: BreadcrumbsProps) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const items = breadcrumbTrailForPath(pathname);

  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label={t('shell.breadcrumbs.navLabel')}
      className={cn('min-w-0', className)}
    >
      <ol className="flex min-w-0 flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          const label = t(item.labelKey);

          return (
            <li key={`${item.labelKey}-${item.to ?? 'current'}`} className="flex items-center gap-2">
              {index > 0
                ? (
                    <ChevronRight
                      aria-hidden
                      className="size-4 shrink-0 text-muted-foreground"
                    />
                  )
                : null}
              {item.to && !isCurrent
                ? (
                    <Link
                      to={item.to}
                      className="truncate text-sm text-muted-foreground transition-colors duration-100 ease-out hover:text-foreground"
                    >
                      {label}
                    </Link>
                  )
                : (
                    <span
                      aria-current={isCurrent ? 'page' : undefined}
                      className="truncate text-sm font-medium text-foreground"
                    >
                      {label}
                    </span>
                  )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
