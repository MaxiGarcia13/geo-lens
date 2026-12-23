'use client';

import type { AuditLinkProps } from '@geo-lens/auditor';
import Link from 'next/link';

export function WebAuditLink({ href, className, children, ...props }: AuditLinkProps) {
  return (
    <Link href={href} className={className} {...props}>
      {children}
    </Link>
  );
}
