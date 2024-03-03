import { useLocation } from 'react-router-dom';

export const useGetQueryParams = (paramNames: string[]) => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const params = paramNames.reduce((acc, curr) => {
    acc[curr] = queryParams.get(curr);
    return acc;
  }, {} as Record<string, string | null>);
  return params;
};
