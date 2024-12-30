import { Suspense } from 'react';
import { Navigate, Outlet, RouteObject, useRoutes } from 'react-router-dom';
import {
  ForgotPasswordForm,
  LoginForm,
  Logout,
  ResetPasswordForm,
  SignUpForm,
} from '@/features/auth';
import { RequiresQueryParams } from '@/shared';

export const AuthPages = () => {
  const routes: RouteObject[] = [
    {
      path: '',
      element: (
        // TODO: add loading component */}
        <Suspense fallback={<>Loading...</>}>
          <div className='w-full h-full flex items-center justify-center'>
            <Outlet />
          </div>
        </Suspense>
      ),
      children: [
        { path: '*', element: <Navigate to='/auth/login' /> },
        { path: 'login', element: <LoginForm /> },
        { path: 'logout', element: <Logout /> },
        { path: 'signup', element: <SignUpForm /> },
        { path: 'forgot-password', element: <ForgotPasswordForm /> },
        {
          path: 'reset-password',
          element: (
            <RequiresQueryParams requiredParams={['email', 'token']}>
              <ResetPasswordForm />
            </RequiresQueryParams>
          ),
        },
      ],
    },
  ];

  return useRoutes(routes);
};
