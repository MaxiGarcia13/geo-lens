import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  cn,
  Input,
  Label,
} from '@geo-lens/ui';
import { Trans, useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router';
import { useAuditStore } from '#/stores/audit-store.js';
import {
  auditAnalyzingPath,
  auditHomePath,
  auditResultPath,
} from '#/utils/audit-paths.js';

export interface HomeScreenProps {
  className?: string;
}

export function HomeScreen({ className }: HomeScreenProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const brand = useAuditStore((state) => state.brand);
  const url = useAuditStore((state) => state.url);
  const includeAiVisibility = useAuditStore((state) => state.includeAiVisibility);
  const isRunning = useAuditStore((state) => state.isRunning);
  const auditError = useAuditStore((state) => state.auditError);
  const setBrand = useAuditStore((state) => state.setBrand);
  const setUrl = useAuditStore((state) => state.setUrl);
  const setIncludeAiVisibility = useAuditStore((state) => state.setIncludeAiVisibility);
  const clearAuditError = useAuditStore((state) => state.clearAuditError);
  const runAudit = useAuditStore((state) => state.runAudit);

  async function handleSubmit() {
    clearAuditError();
    void navigate(auditAnalyzingPath());
    const auditId = await runAudit();
    void navigate(auditId
      ? auditResultPath(auditId)
      : auditHomePath());
  }

  return (
    <div className={cn('flex w-full max-w-xl flex-col gap-8', className)}>
      <div className="flex flex-col gap-2 text-center">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
          {t('shell.brand')}
        </h1>
        <p className="text-base text-muted-foreground">{t('home.description')}</p>
      </div>

      <Card>
        <CardHeader className="gap-2 p-6">
          <CardTitle>{t('home.title')}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6 p-6 pt-0">
          <div className="flex flex-col gap-2">
            <Label htmlFor="home-brand">{t('home.brandLabel')}</Label>
            <Input
              id="home-brand"
              value={brand}
              placeholder={t('home.brandPlaceholder')}
              autoComplete="organization"
              onChange={(event) => setBrand(event.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="home-url">{t('home.urlLabel')}</Label>
            <Input
              id="home-url"
              type="url"
              value={url}
              placeholder={t('home.urlPlaceholder')}
              autoComplete="url"
              onChange={(event) => setUrl(event.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 text-sm text-foreground">
            <input
              id="home-include-ai"
              type="checkbox"
              checked={includeAiVisibility}
              onChange={(event) => setIncludeAiVisibility(event.target.checked)}
              className="size-4 shrink-0 rounded-sm border border-input accent-primary"
            />
            <span>
              <Trans
                i18nKey="home.includeAiLabel"
                components={{
                  keysLink: (
                    <Link
                      to="/settings/api-keys"
                      className="font-medium text-primary underline underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80"
                    />
                  ),
                }}
              />
            </span>
          </div>

          <Button
            type="button"
            size="lg"
            disabled={isRunning || brand.trim() === '' || url.trim() === ''}
            onClick={() => {
              void handleSubmit();
            }}
          >
            {t('home.submitLabel')}
          </Button>
        </CardContent>
      </Card>

      {auditError
        ? (
            <p className="text-sm text-destructive" role="alert">
              {t('auditError')}
            </p>
          )
        : null}
    </div>
  );
}
