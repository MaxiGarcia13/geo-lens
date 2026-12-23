import type { AnchorHTMLAttributes, ReactNode } from 'react';

export interface AuditLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  children: ReactNode;
}

export type AuditLinkComponent = (props: AuditLinkProps) => ReactNode;
