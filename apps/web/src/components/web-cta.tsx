import { Button } from '@geo-lens/ui';
import { Radar } from 'lucide-react';
import Link from 'next/link';

export interface WebCtaProps {
  href: string;
  label: string;
  size?: 'default' | 'sm' | 'lg';
  variant?: 'default' | 'outline';
  icon?: boolean;
}

export function WebCta({
  href,
  label,
  size = 'default',
  variant = 'default',
  icon = false,
}: WebCtaProps) {
  return (
    <Button asChild size={size} variant={variant} className="w-fit">
      <Link href={href}>
        {icon
          ? <Radar aria-hidden="true" />
          : null}
        {label}
      </Link>
    </Button>
  );
}
