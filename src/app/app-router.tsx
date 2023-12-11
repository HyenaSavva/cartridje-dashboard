import { createBrowserRouter } from 'react-router-dom';
import { AuthPage } from '@/pages/auth-page';
import { MainLayout } from './layouts/main-layout';

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: MainLayout,
    children: [{ path: '', element: <AuthPage /> }],
  },
]);
