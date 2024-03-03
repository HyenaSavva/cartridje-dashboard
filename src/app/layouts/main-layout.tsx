import { Navigate, useLocation } from 'react-router-dom';

import { SideBar } from '@/widgets/side-bar';
import { selectUserData } from '@/entities/user';
import { useAppSelector } from '@/shared/model';
import { Layout } from '@/shared/ui';

export const MainLayout = () => {
  const location = useLocation();
  const { token } = useAppSelector(selectUserData);

  if (!token) {
    return <Navigate to='/auth/login' state={{ from: location }} />;
  }
  return <Layout sidebar={<SideBar />} />;
};
