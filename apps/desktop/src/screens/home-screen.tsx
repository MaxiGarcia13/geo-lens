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

export interface HomeScreenLabels {
  title: string;
  description: string;
  brandLabel: string;
  brandPlaceholder: string;
  urlLabel: string;
  urlPlaceholder: string;
  includeAiLabel: string;
  submitLabel: string;
}

export interface HomeScreenProps {
  brand: string;
  url: string;
  includeAiVisibility: boolean;
  labels: HomeScreenLabels;
  submitting?: boolean;
  onBrandChange: (brand: string) => void;
  onUrlChange: (url: string) => void;
  onIncludeAiVisibilityChange: (include: boolean) => void;
  onSubmit: () => void;
  className?: string;
}

export function HomeScreen({
  brand,
  url,
  includeAiVisibility,
  labels,
  submitting = false,
  onBrandChange,
  onUrlChange,
  onIncludeAiVisibilityChange,
  onSubmit,
  className,
}: HomeScreenProps) {
  return (
    <div className={cn('flex w-full max-w-xl flex-col gap-8', className)}>
      <div className="flex flex-col gap-2 text-center">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
          Geo Lens
        </h1>
        <p className="text-base text-muted-foreground">{labels.description}</p>
      </div>

      <Card>
        <CardHeader className="gap-2 p-6">
          <CardTitle>{labels.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6 p-6 pt-0">
          <div className="flex flex-col gap-2">
            <Label htmlFor="home-brand">{labels.brandLabel}</Label>
            <Input
              id="home-brand"
              value={brand}
              placeholder={labels.brandPlaceholder}
              autoComplete="organization"
              onChange={(event) => onBrandChange(event.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="home-url">{labels.urlLabel}</Label>
            <Input
              id="home-url"
              type="url"
              value={url}
              placeholder={labels.urlPlaceholder}
              autoComplete="url"
              onChange={(event) => onUrlChange(event.target.value)}
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={includeAiVisibility}
              onChange={(event) => onIncludeAiVisibilityChange(event.target.checked)}
              className="size-4 rounded-sm border border-input accent-primary"
            />
            {labels.includeAiLabel}
          </label>

          <Button
            type="button"
            size="lg"
            disabled={submitting || brand.trim() === '' || url.trim() === ''}
            onClick={onSubmit}
          >
            {labels.submitLabel}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
