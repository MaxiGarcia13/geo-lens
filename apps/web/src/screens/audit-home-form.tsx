'use client';

import type { FormEvent } from 'react';
import type { AuditMessages } from '#/i18n/types.js';
import { HomeAuditFields } from '@geo-lens/auditor';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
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
      </CardHeader>
      <CardContent className="flex flex-col gap-6 p-6 pt-0">
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <HomeAuditFields
            messages={messages}
            brand={brand}
            url={url}
            brandInputId="web-audit-brand"
            urlInputId="web-audit-url"
            urlInputType="text"
            urlRequired
            onBrandChange={setBrand}
            onUrlChange={setUrl}
          />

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
