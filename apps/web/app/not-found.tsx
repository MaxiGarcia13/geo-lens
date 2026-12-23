import Link from 'next/link';
import { DEFAULT_LOCALE } from '#/i18n/locales.js';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-4 px-6 py-10">
      <h1 className="font-display text-3xl font-extrabold tracking-tight">Geo Lens</h1>
      <p className="text-base text-muted-foreground">This page does not exist.</p>
      <Link
        href={`/${DEFAULT_LOCALE}`}
        className="text-sm font-medium text-primary underline underline-offset-2"
      >
        Back to the landing
      </Link>
    </main>
  );
}
