import { Navigate, Outlet, RouteObject, useRoutes } from 'react-router-dom';
import { ForgotPasswordForm, LoginForm, ResetPasswordForm, SignUpForm } from '@/features/auth';
import { RequiresQueryParams } from '@/shared';
import styles from './auth-pages.module.css';

export const AuthPages = () => {
  const routes: RouteObject[] = [
    {
      path: '',
      element: (
        <div className={styles.container}>
          <Outlet />
        </div>
      ),
      children: [
        { path: '*', element: <Navigate to='/auth/login' /> },
        { path: 'login', element: <LoginForm /> },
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
