import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { config } from '@/shared/lib';

export const baseApi = createApi({
  reducerPath: 'api',
  tagTypes: ['Roles', 'Categories', 'Users', 'Manufacturers', 'Organizations'],
  baseQuery: fetchBaseQuery({
    baseUrl: config.API_SERVER_URL + '/api',
    validateStatus: ({ status }) => status < 400,
  }),
  endpoints: () => ({}),
});
