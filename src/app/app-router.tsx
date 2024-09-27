import { Navigate, createBrowserRouter } from 'react-router-dom';
import {
  AuthPages,
  Dashboard,
  Manufacturers,
  Roles,
  Categories,
  Organizations,
  Users,
  Products,
  Taxes,
  MarketPlaces,
  Marketables,
} from '@/pages';
import { SignUpConfirm, SignUpRedirect, ResetPasswordConfirm } from '@/features/auth';
import { RequiresQueryParams } from '@/shared';
import { Layout } from '@/shared/ui';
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
    children: [
      { path: 'email', element: <SignUpConfirm /> },
      { path: 'reset', element: <ResetPasswordConfirm /> },
    ],
  },
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <>404</>,

    children: [
      { path: '*', element: <Navigate to='/' /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'manufacturers', element: <Manufacturers /> },
      { path: 'roles', element: <Roles /> },
      { path: 'categories', element: <Categories /> },
      { path: 'organizations', element: <Organizations /> },
      { path: 'users', element: <Users /> },
      { path: 'products', element: <Products /> },
      { path: 'taxes', element: <Taxes /> },
      { path: 'market-places', element: <MarketPlaces /> },
      { path: 'marketables', element: <Marketables /> },
    ],
  },
]);
