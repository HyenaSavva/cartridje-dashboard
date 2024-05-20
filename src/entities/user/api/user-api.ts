import { baseApi } from '@/shared/api';
import type {
  User,
  Token,
  UserCredentials,
  SignupRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ValidateTokenRequest,
  RedirectResponse,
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
    register: build.mutation<RedirectResponse, SignupRequest>({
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
    //TODO: Change to token api
    validateToken: build.query<RedirectResponse, ValidateTokenRequest>({
      query: ({ email, token }) => ({
        url: `confirmation/confirm?email=${email}&token=${token}`,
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
