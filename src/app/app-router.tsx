import { lazy } from 'react';
import { Navigate, createBrowserRouter } from 'react-router-dom';

const AuthPages = lazy(() => import('@/pages/auth-pages'));
const Dashboard = lazy(() => import('@/pages/dashboard'));
const Manufacturers = lazy(() => import('@/pages/manufactures'));
const Roles = lazy(() => import('@/pages/roles'));
const Categories = lazy(() => import('@/pages/categories'));
const Organizations = lazy(() => import('@/pages/organizations'));
const Users = lazy(() => import('@/pages/users'));
const Products = lazy(() => import('@/pages/products'));
const Taxes = lazy(() => import('@/pages/taxes'));
const MarketPlaces = lazy(() => import('@/pages/market-places'));
const Marketables = lazy(() => import('@/pages/marketables'));
const Settings = lazy(() => import('@/pages/settings'));
const Profile = lazy(() => import('@/pages/profile'));
const Page404 = lazy(() => import('@/pages/404'));

import { SignUpConfirm, SignUpRedirect, ResetPasswordConfirm, Logout } from '@/features/auth';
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
  { path: '/auth/logout', element: <Layout />, children: [{ path: '', element: <Logout /> }] },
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
    errorElement: <Page404 />,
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
      { path: 'settings', element: <Settings /> },
      { path: 'profile', element: <Profile /> },
      { path: 'notfound', element: <Page404 /> },
    ],
  },
]);
