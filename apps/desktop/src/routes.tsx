import { createBrowserRouter, Navigate } from 'react-router';
import { AppLayout } from '#/layouts/app-layout.js';
import { ActionPlanScreen } from '#/screens/action-plan-screen.js';
import { AnalyzingScreen } from '#/screens/analyzing-screen.js';
import {
  GuideKeysPanel,
  GuideMcpPanel,
  GuideScoresPanel,
  GuideScreen,
} from '#/screens/guide-screen/index.js';
import { HistoryScreen } from '#/screens/history-screen.js';
import { HomeScreen } from '#/screens/home-screen/index.js';
import { ResultScreen } from '#/screens/result-screen/index.js';
import {
  SettingsApiKeysPanel,
  SettingsAppearancePanel,
  SettingsGeneralPanel,
  SettingsScreen,
} from '#/screens/settings-screen/index.js';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/audit" replace /> },
      { path: 'audit', element: <HomeScreen /> },
      { path: 'audit/analyzing', element: <AnalyzingScreen /> },
      { path: 'audit/:auditId/result', element: <ResultScreen /> },
      { path: 'audit/:auditId/action-plan', element: <ActionPlanScreen /> },
      { path: 'history', element: <HistoryScreen /> },
      {
        path: 'guide',
        element: <GuideScreen />,
        children: [
          { index: true, element: <Navigate to="scores" replace /> },
          { path: 'scores', element: <GuideScoresPanel /> },
          { path: 'mcp', element: <GuideMcpPanel /> },
          { path: 'keys', element: <GuideKeysPanel /> },
        ],
      },
      {
        path: 'settings',
        element: <SettingsScreen />,
        children: [
          { index: true, element: <Navigate to="general" replace /> },
          { path: 'general', element: <SettingsGeneralPanel /> },
          { path: 'appearance', element: <SettingsAppearancePanel /> },
          { path: 'api-keys', element: <SettingsApiKeysPanel /> },
        ],
      },
      { path: '*', element: <Navigate to="/audit" replace /> },
    ],
  },
]);
