import type { AuditLinkProps } from '#/types/audit-link.js';

export function AuditAnchor({ href, className, children, ...props }: AuditLinkProps) {
  return (
    <a href={href} className={className} {...props}>
      {children}
    </a>
  );
}
