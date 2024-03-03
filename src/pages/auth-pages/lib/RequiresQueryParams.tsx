import { useLocation, Navigate } from 'react-router-dom';

export const RequiresQueryParams = ({
  children,
  requiredParams,
}: {
  children: React.ReactNode;
  requiredParams: string[];
}) => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const hasRequiredParams = requiredParams.every((param) =>
    queryParams.has(param)
  );

  return hasRequiredParams ? children : <Navigate to='/auth/login' />;
};
