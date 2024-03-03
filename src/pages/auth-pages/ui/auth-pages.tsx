import {
  Navigate,
  Outlet,
  RouteObject,
  useRoutes,
  useSearchParams,
} from 'react-router-dom';

import {
  ForgotPasswordForm,
  ResetPasswordForm,
  LoginForm,
  SignUpForm,
} from '@/features/auth-forms';

import { useValidateTokenQuery } from '@/entities/user';
import { RequiresQueryParams } from '../lib';
import styles from './auth-pages.module.css';

const SignupConfirm = () => {
  const [searchParams] = useSearchParams();

  const email = searchParams.get('email') as string;
  const token = searchParams.get('token') as string;

  const { error } = useValidateTokenQuery({ email, token });
  if (error) {
    return <div>Invalid token</div>;
  }

  return <div>SignupConfirm</div>;
};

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
        {
          path: 'signup-confirm',
          element: (
            <RequiresQueryParams requiredParams={['email', 'token']}>
              <SignupConfirm />
            </RequiresQueryParams>
          ),
        },
      ],
    },
  ];

  return useRoutes(routes);
};
