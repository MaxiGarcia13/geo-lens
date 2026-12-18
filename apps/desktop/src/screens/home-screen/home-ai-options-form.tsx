import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from '@geo-lens/ui';
import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router';

export interface HomeAiOptionsFormProps {
  url: string;
  brand: string;
  region: string;
  includeAiVisibility: boolean;
  disabled: boolean;
  onBrandChange: (brand: string) => void;
  onRegionChange: (region: string) => void;
  onIncludeAiVisibilityChange: (include: boolean) => void;
  onBack: () => void;
  onSubmit: () => void;
}

export function HomeAiOptionsForm({
  url,
  brand,
  region,
  includeAiVisibility,
  disabled,
  onBrandChange,
  onRegionChange,
  onIncludeAiVisibilityChange,
  onBack,
  onSubmit,
}: HomeAiOptionsFormProps) {
  const { t } = useTranslation();
  const brandRequiredMissing = includeAiVisibility && brand.trim() === '';

  return (
    <Card>
      <CardHeader className="gap-2 p-6">
        <CardTitle>{t('home.step2Title')}</CardTitle>
        <p className="text-sm text-muted-foreground">{t('home.step2Description')}</p>
        <p className="truncate font-mono text-xs text-muted-foreground">{url}</p>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 p-6 pt-0">
        <div className="flex items-start gap-2 text-sm text-foreground">
          <input
            id="home-include-ai"
            type="checkbox"
            checked={includeAiVisibility}
            onChange={(event) => onIncludeAiVisibilityChange(event.target.checked)}
            className="mt-0.5 size-4 shrink-0 rounded-sm border border-input accent-primary"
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

        {includeAiVisibility
          ? (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="home-brand">{t('home.brandLabel')}</Label>
                  <Input
                    id="home-brand"
                    value={brand}
                    placeholder={t('home.brandPlaceholder')}
                    autoComplete="organization"
                    aria-required
                    onChange={(event) => onBrandChange(event.target.value)}
                  />
                  <p className="text-sm text-muted-foreground">{t('home.brandHint')}</p>
                  {brandRequiredMissing
                    ? (
                        <p className="text-sm text-destructive" role="alert">
                          {t('home.brandRequired')}
                        </p>
                      )
                    : null}
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="home-region">{t('home.regionLabel')}</Label>
                  <Input
                    id="home-region"
                    value={region}
                    placeholder={t('home.regionPlaceholder')}
                    autoComplete="country-name"
                    onChange={(event) => onRegionChange(event.target.value)}
                  />
                  <p className="text-sm text-muted-foreground">{t('home.regionHint')}</p>
                </div>
              </div>
            )
          : null}

        <div className="flex flex-wrap gap-4">
          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={disabled}
            onClick={onBack}
          >
            {t('shell.back')}
          </Button>
          <Button
            type="button"
            size="lg"
            disabled={disabled || brandRequiredMissing}
            onClick={onSubmit}
          >
            {t('home.submitLabel')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
