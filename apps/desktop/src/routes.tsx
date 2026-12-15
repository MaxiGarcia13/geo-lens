import { createBrowserRouter, Navigate } from 'react-router';
import { AppLayout } from '#/layouts/app-layout.js';
import { ActionPlanScreen } from '#/screens/action-plan-screen.js';
import { AnalyzingScreen } from '#/screens/analyzing-screen.js';
import { HistoryScreen } from '#/screens/history-screen.js';
import { HomeScreen } from '#/screens/home-screen.js';
import { ResultScreen } from '#/screens/result-screen/index.js';
import { SettingsScreen } from '#/screens/settings-screen.js';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomeScreen /> },
      { path: 'analyzing', element: <AnalyzingScreen /> },
      { path: 'result', element: <ResultScreen /> },
      { path: 'action-plan', element: <ActionPlanScreen /> },
      { path: 'history', element: <HistoryScreen /> },
      { path: 'settings', element: <SettingsScreen /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
