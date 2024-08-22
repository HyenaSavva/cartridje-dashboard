import { baseApi } from '@/shared/api';
import type { User, UserCreateRequest } from '../model';

const users = '/users';

export const usersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUsers: build.query<User[], void>({
      query: () => users,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Users' as const, id })),
              { type: 'Users', id: 'LIST' },
            ]
          : [{ type: 'Users', id: 'LIST' }],
    }),
    getUser: build.query<User, { id: number }>({
      query: ({ id }) => `${users}/${id}`,
      providesTags: (result, error, { id }) => [{ type: 'Users', id }],
    }),
    createUser: build.mutation<User, UserCreateRequest>({
      query: (credentials) => ({
        method: 'POST',
        url: users,
        body: credentials,
      }),
      invalidatesTags: [{ type: 'Users', id: 'LIST' }],
    }),
    updateUser: build.mutation<User, { id: number } & UserCreateRequest>({
      query: ({ id, ...userCreateRequest }) => ({
        method: 'PATCH',
        url: `${users}/${id}`,
        body: userCreateRequest,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Users', id }],
    }),
    deleteUser: build.mutation<void, { id: number }>({
      query: ({ id }) => ({ method: 'DELETE', url: `${users}/${id}` }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Users', id }],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi;
