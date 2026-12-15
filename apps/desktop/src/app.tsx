import { useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { router } from '#/routes.js';
import { useSettingsStore } from '#/stores/settings-store.js';

export function App() {
  const hydrate = useSettingsStore((state) => state.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return <RouterProvider router={router} />;
}
