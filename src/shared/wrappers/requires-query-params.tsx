import { FC, ReactNode, createContext, useContext } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';

const QueryParamsContext = createContext<Record<string, string> | null>(null);

interface RequiresQueryParamsProps {
  children: ReactNode;
  requiredParams: string[];
}

export const RequiresQueryParams: FC<RequiresQueryParamsProps> = ({ children, requiredParams }) => {
  const [searchParams] = useSearchParams();
  const hasRequiredParams = requiredParams.every((param) => searchParams.has(param));

  const paramsValues = requiredParams.reduce((acc, param) => {
    const value = searchParams.get(param);
    if (value) acc[param] = value;
    return acc;
  }, {} as Record<string, string>);

  return hasRequiredParams ? (
    <QueryParamsContext.Provider value={paramsValues}>{children}</QueryParamsContext.Provider>
  ) : (
    <Navigate to='/auth/login' />
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useQueryParams = () => {
  const context = useContext(QueryParamsContext);
  if (context === null) {
    throw new Error('useQueryParams must be used within a RequiresQueryParams');
  }
  return context;
};
