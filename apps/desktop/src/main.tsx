import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { loadSettingsPreferences } from '#/utils/settings-preferences.js';
import { applyDocumentTheme } from '#/utils/theme.js';
import { App } from './app.js';
import '#/i18n/setup.js';
import './styles.css';

applyDocumentTheme(loadSettingsPreferences().theme);

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
