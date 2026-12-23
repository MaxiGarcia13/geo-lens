'use client';

import type { FormEvent } from 'react';
import type { AuditMessages } from '#/i18n/types.js';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from '@geo-lens/ui';
import { useState } from 'react';

export interface AuditHomeFormProps {
  messages: AuditMessages;
  errorMessage: string | null;
  onSubmit: (input: { url: string; brand: string }) => void;
}

export function AuditHomeForm({
  messages,
  errorMessage,
  onSubmit,
}: AuditHomeFormProps) {
  const [brand, setBrand] = useState('');
  const [url, setUrl] = useState('');
  const canSubmit = url.trim() !== '';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) {
      return;
    }
    onSubmit({
      url: url.trim(),
      brand: brand.trim(),
    });
  }

  return (
    <Card>
      <CardHeader className="gap-2 p-6">
        <CardTitle>{messages.home.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{messages.home.description}</p>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 p-6 pt-0">
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="web-audit-brand">{messages.home.brandLabel}</Label>
              <Input
                id="web-audit-brand"
                value={brand}
                placeholder={messages.home.brandPlaceholder}
                autoComplete="organization"
                onChange={(event) => setBrand(event.target.value)}
              />
              <p className="text-sm text-muted-foreground">{messages.home.brandHint}</p>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="web-audit-url">{messages.home.urlLabel}</Label>
              <Input
                id="web-audit-url"
                type="text"
                inputMode="url"
                value={url}
                placeholder={messages.home.urlPlaceholder}
                autoComplete="url"
                required
                onChange={(event) => setUrl(event.target.value)}
              />
              <p className="text-sm text-muted-foreground">{messages.home.urlHint}</p>
            </div>
          </div>

          {errorMessage
            ? (
                <p className="text-sm text-destructive" role="alert">
                  {errorMessage}
                </p>
              )
            : null}

          <Button
            type="submit"
            size="lg"
            className="w-full sm:w-auto sm:self-end"
            disabled={!canSubmit}
          >
            {messages.home.submitLabel}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
