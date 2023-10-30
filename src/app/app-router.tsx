import { createBrowserRouter } from 'react-router-dom';
import { AuthPage } from '@/pages/auth-page';
import { Layout } from '@/shared/ui';

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [{ path: '', element: <AuthPage /> }],
  },
]);
