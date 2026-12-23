'use client';

import type { AuditLinkComponent } from '#/types/audit-link.js';
import { Button, cn } from '@geo-lens/ui';
import { ArrowLeft } from 'lucide-react';
import { AuditAnchor } from '#/components/audit-anchor.js';

interface BackButtonBaseProps {
  label: string;
  className?: string;
}

export interface BackButtonHistoryProps extends BackButtonBaseProps {
  variant?: 'back';
  onClick: () => void;
}

export interface BackButtonLinkProps extends BackButtonBaseProps {
  variant: 'link';
  href: string;
  linkComponent?: AuditLinkComponent;
}

export type BackButtonProps = BackButtonHistoryProps | BackButtonLinkProps;

const BACK_BUTTON_CLASS_NAME
  = 'h-auto gap-2 self-start p-0 text-primary hover:bg-transparent hover:text-primary/80';

export function BackButton(props: BackButtonProps) {
  const className = cn(BACK_BUTTON_CLASS_NAME, props.className);
  const content = (
    <>
      <ArrowLeft className="size-4" aria-hidden="true" />
      {props.label}
    </>
  );

  if (props.variant === 'link') {
    const LinkComponent = props.linkComponent ?? AuditAnchor;

    return (
      <Button asChild variant="ghost" size="sm" className={className}>
        <LinkComponent href={props.href}>
          {content}
        </LinkComponent>
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={className}
      onClick={props.onClick}
    >
      {content}
    </Button>
  );
}
