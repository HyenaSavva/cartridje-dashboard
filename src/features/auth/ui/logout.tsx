import { FC, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { deleteUser } from '@/entities/user';
import { useAppDispatch } from '@/shared/model';

export const Logout: FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(deleteUser());
  }, [dispatch]);

  return <Navigate to='/auth/login' />;
};
