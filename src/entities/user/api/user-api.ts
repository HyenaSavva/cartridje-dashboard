import { baseApi } from '@/shared/api';
import type {
  UserCredentials,
  Token,
  SignupRequest,
  ForgotPasswordRequest,
  User,
  ResetPasswordRequest,
} from '../model';

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<User, UserCredentials>({
      query: (credentials) => ({
        method: 'post',
        url: 'auth/login',
        body: credentials,
      }),
    }),
    register: build.mutation<void, SignupRequest>({
      query: (credentials) => ({
        method: 'post',
        url: 'auth/register',
        body: credentials,
      }),
    }),
    forgotPassword: build.mutation<Token, ForgotPasswordRequest>({
      query: (email) => ({
        method: 'post',
        url: 'auth/forgot',
        body: email,
      }),
    }),
    resetPassword: build.mutation<void, ResetPasswordRequest>({
      query: (resetPasswordRequest) => ({
        method: 'patch',
        url: 'auth/reset',
        body: resetPasswordRequest,
      }),
    }),
    validateToken: build.query<void, { email: string; token: string }>({
      query: ({ email, token }) => ({
        url: `auth/confirmation/validate?email=${email}&token=${token}`,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useValidateTokenQuery,
} = userApi;
