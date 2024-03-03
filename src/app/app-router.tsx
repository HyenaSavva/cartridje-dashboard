import { Navigate, createBrowserRouter } from 'react-router-dom';
import { AuthPages, Dashboard } from '@/pages';
import { MainLayout, AuthLayout } from './layouts';

export const appRouter = createBrowserRouter([
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { path: '', element: <Navigate to='login' /> },
      { path: '*', element: <AuthPages /> },
    ],
  },
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <>404</>,

    children: [
      { path: '*', element: <Navigate to='/' /> },
      { path: 'dashboard', element: <Dashboard /> },
    ],
  },
]);
