import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { config } from '@/shared/lib';

const baseQuery = fetchBaseQuery({
  baseUrl: config.API_SERVER_URL + '/api',
  validateStatus: ({ status }) => status < 400,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).user.token;
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: 'api',
  tagTypes: [
    'Roles',
    'Categories',
    'Users',
    'Manufacturers',
    'Organizations',
    'Products',
    'Taxes',
    'Markets',
    'Marketable',
  ],
  baseQuery,
  endpoints: () => ({}),
});
