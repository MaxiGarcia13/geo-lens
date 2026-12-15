import { Outlet } from 'react-router';
import { AppShell } from '#/components/app-shell/app-shell.js';

export function AppLayout() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}
