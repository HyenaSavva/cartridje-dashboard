import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { selectUserData } from '@/entities/user';
import { useAppSelector } from '@/shared/model';
import { Layout } from '@/shared/ui';

export const AuthLayout = () => {
  const [navigate, location] = [useNavigate(), useLocation()];
  const { token } = useAppSelector(selectUserData);

  useEffect(() => {
    if (token) {
      const redirectPath = location.state?.from?.pathname || '/dashboard';
      navigate(redirectPath);
    }
  }, [token, location.state, navigate]);

  return <Layout />;
};
