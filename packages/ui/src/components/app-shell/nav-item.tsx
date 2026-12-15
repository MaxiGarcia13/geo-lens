import type { ReactNode } from 'react';
import { cn } from '#/utils/cn.js';
import { Button } from '../button/index.js';

export interface NavItemProps {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
}

export function NavItem({ label, active, onClick, icon }: NavItemProps) {
  return (
    <Button
      type="button"
      variant={active ? 'default' : 'ghost'}
      size="icon"
      title={label}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
      className={cn(!active && 'text-muted-foreground hover:bg-muted hover:text-foreground')}
    >
      {icon}
    </Button>
  );
}
