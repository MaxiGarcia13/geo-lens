import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';

export interface HomeUrlFormProps {
  url: string;
  disabled: boolean;
  onUrlChange: (url: string) => void;
  onContinue: () => void;
}

export function HomeUrlForm({
  url,
  disabled,
  onUrlChange,
  onContinue,
}: HomeUrlFormProps) {
  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader className="gap-2 p-6">
        <CardTitle>{t('home.title')}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 p-6 pt-0">
        <div className="flex flex-col gap-2">
          <Label htmlFor="home-url">{t('home.urlLabel')}</Label>
          <Input
            id="home-url"
            type="url"
            value={url}
            placeholder={t('home.urlPlaceholder')}
            autoComplete="url"
            onChange={(event) => onUrlChange(event.target.value)}
          />
        </div>

        <Button
          type="button"
          size="lg"
          disabled={disabled || url.trim() === ''}
          onClick={onContinue}
        >
          {t('home.continueLabel')}
        </Button>
      </CardContent>
    </Card>
  );
}
