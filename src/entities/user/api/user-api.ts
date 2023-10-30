import { baseApi } from '@/shared/api';
import type { User, UserCredentials, Token } from '../model';

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    me: build.query<User, UserCredentials>({
      query: () => 'me',
    }),
    login: build.mutation<Token, UserCredentials>({
      query: (credentials) => ({
        method: 'post',
        url: 'login',
        body: credentials,
      }),
    }),
    register: build.mutation<Token, UserCredentials>({
      query: (credentials) => ({
        method: 'post',
        url: 'register',
        body: credentials,
      }),
    }),
  }),
});

export const { useMeQuery, useLoginMutation, useRegisterMutation } = userApi;
