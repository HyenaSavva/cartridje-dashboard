import { baseApi, UserApiEndpoints } from '@/shared/api';
import type {
  User,
  UserCredentials,
  SignupRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ValidateTokenRequest,
} from '../model';

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<User, UserCredentials>({
      query: (credentials) => ({
        method: 'post',
        url: UserApiEndpoints.Login,
        body: credentials,
      }),
    }),
    register: build.mutation<RedirectResponse, SignupRequest>({
      query: (credentials) => ({
        method: 'post',
        url: UserApiEndpoints.Register,
        body: credentials,
      }),
    }),
    forgotPassword: build.mutation<RedirectResponse, ForgotPasswordRequest>({
      query: (email) => ({
        method: 'post',
        url: UserApiEndpoints.ForgotPassword,
        body: email,
      }),
    }),
    resetPassword: build.mutation<void, ResetPasswordRequest>({
      query: (resetPasswordRequest) => ({
        method: 'patch',
        url: UserApiEndpoints.ResetPassword,
        body: resetPasswordRequest,
      }),
    }),
    //TODO: Change to token api
    validateToken: build.query<RedirectResponse, ValidateTokenRequest>({
      query: ({ email, token }) => ({
        url: UserApiEndpoints.ConfirmToken + `?email=${email}&token=${token}`,
      }),
    }),
    confirmToken: build.query<RedirectResponse, ValidateTokenRequest>({
      query: ({ email, token }) => ({
        url: UserApiEndpoints.ValidateToken + `?email=${email}&token=${token}`,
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
  useConfirmTokenQuery,
} = userApi;
