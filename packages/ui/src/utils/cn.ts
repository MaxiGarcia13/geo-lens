import type { ClassValue } from 'clsx';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...classValues: ClassValue[]): string {
  // eslint-disable-next-line tailwindcss/no-custom-classname
  return twMerge(clsx(classValues));
}
