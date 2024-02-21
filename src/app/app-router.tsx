import { createBrowserRouter } from 'react-router-dom';
import { AuthPage } from '@/pages/auth-page';
import { Dashboard } from '@/pages/dashboard';
import { MainLayout } from './layouts/main-layout';

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: MainLayout,
    children: [
      { path: 'login', element: <AuthPage /> },
      { path: 'dashboard', element: <Dashboard /> },
    ],
  },
]);
