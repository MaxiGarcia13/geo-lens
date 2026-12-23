'use client';

import type { AuditorMessages } from '#/copy/types.js';
import { Input, Label } from '@geo-lens/ui';

export interface HomeAuditFieldsProps {
  messages: AuditorMessages;
  brand: string;
  url: string;
  brandInputId?: string;
  urlInputId?: string;
  urlInputType?: 'url' | 'text';
  urlRequired?: boolean;
  brandHint?: string;
  onBrandChange: (brand: string) => void;
  onUrlChange: (url: string) => void;
}

export function HomeAuditFields({
  messages,
  brand,
  url,
  brandInputId = 'audit-brand',
  urlInputId = 'audit-url',
  urlInputType = 'url',
  urlRequired = false,
  brandHint,
  onBrandChange,
  onUrlChange,
}: HomeAuditFieldsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-2">
        <Label htmlFor={brandInputId}>{messages.home.brandLabel}</Label>
        <Input
          id={brandInputId}
          value={brand}
          placeholder={messages.home.brandPlaceholder}
          autoComplete="organization"
          onChange={(event) => onBrandChange(event.target.value)}
        />
        <p className="text-sm text-muted-foreground">{brandHint ?? messages.home.brandHint}</p>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={urlInputId}>{messages.home.urlLabel}</Label>
        <Input
          id={urlInputId}
          type={urlInputType}
          inputMode={urlInputType === 'text'
            ? 'url'
            : undefined}
          value={url}
          placeholder={messages.home.urlPlaceholder}
          autoComplete="url"
          required={urlRequired}
          onChange={(event) => onUrlChange(event.target.value)}
        />
        <p className="text-sm text-muted-foreground">{messages.home.urlHint}</p>
      </div>
    </div>
  );
}
