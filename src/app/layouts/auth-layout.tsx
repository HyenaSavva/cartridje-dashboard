import { Navigate } from 'react-router-dom';

import { selectUserData } from '@/entities/user';
import { useAppSelector } from '@/shared/model';
import { Layout, AuthSideBlock } from '@/shared/ui';

export const AuthLayout = () => {
  const { token } = useAppSelector(selectUserData);

  if (token) {
    return <Navigate to='/' />;
  }

  return <Layout sidebar={<AuthSideBlock />} />;
};
