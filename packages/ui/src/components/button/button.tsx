import type { ButtonHTMLAttributes } from 'react';
import type { ButtonVariantProps } from './button-variants.js';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '#/utils/cn.js';
import { buttonVariants } from './button-variants.js';

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
  ButtonVariantProps {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  type = 'button',
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      type={asChild ? undefined : type}
      {...props}
    />
  );
}
