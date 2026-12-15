import { RouterProvider } from 'react-router';
import { router } from '#/routes.js';

export function App() {
  return <RouterProvider router={router} />;
}
