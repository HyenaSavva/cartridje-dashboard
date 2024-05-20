import { FC, ReactNode } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';

interface RequiresQueryParamsProps {
  children: ReactNode;
  requiredParams: string[];
}

export const RequiresQueryParams: FC<RequiresQueryParamsProps> = ({ children, requiredParams }) => {
  const [searchParams] = useSearchParams();
  const hasRequiredParams = requiredParams.every((param) => searchParams.has(param));

  return hasRequiredParams ? children : <Navigate to='/auth/login' />;
};
