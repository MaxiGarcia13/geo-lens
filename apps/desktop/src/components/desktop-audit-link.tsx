import type { AuditLinkProps } from '@geo-lens/auditor';
import { Link } from 'react-router';

export function DesktopAuditLink({ href, className, children }: AuditLinkProps) {
  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
}
