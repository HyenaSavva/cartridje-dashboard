import { Navigate, createBrowserRouter } from 'react-router-dom';
import { AuthPages, Dashboard } from '@/pages';
import { SignUpConfirm, SignUpRedirect } from '@/features/auth';
import { Layout } from '@/shared/ui';
import { MainLayout, AuthLayout } from './layouts';
import { RequiresQueryParams } from './wrappers/RequiresQueryParams';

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
    path: '/redirect',
    element: (
      <RequiresQueryParams requiredParams={['email']}>
        <Layout />
      </RequiresQueryParams>
    ),
    children: [{ path: 'email', element: <SignUpRedirect /> }],
  },
  {
    path: '/confirm',
    element: (
      <RequiresQueryParams requiredParams={['email', 'token']}>
        <Layout />
      </RequiresQueryParams>
    ),
    children: [{ path: 'email', element: <SignUpConfirm /> }],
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
