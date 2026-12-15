import { cn } from '#/utils/cn.js';

export interface StatusChipProps {
  label: string;
  ready?: boolean;
  className?: string;
}

export function StatusChip({ label, ready = true, className }: StatusChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-border bg-muted px-2 py-1 font-mono text-xs text-muted-foreground',
        className,
      )}
    >
      <span
        className={cn('size-2 rounded-full', ready ? 'bg-success' : 'bg-warning')}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
