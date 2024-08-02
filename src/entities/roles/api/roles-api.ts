import { baseApi } from '@/shared/api';
import { Role, RoleCreateRequest } from '../model';

const roles = '/roles';

export const rolesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getRoles: build.query<Role[], void>({
      query: () => ({ url: roles }),
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Roles' as const, id })),
              { type: 'Roles', id: 'LIST' },
            ]
          : [{ type: 'Roles', id: 'LIST' }],
    }),
    createRole: build.mutation<Role, RoleCreateRequest>({
      query: (roleRequest) => ({ url: roles, method: 'POST', body: roleRequest }),
      invalidatesTags: [{ type: 'Roles', id: 'LIST' }],
    }),
    updateRole: build.mutation<Role, { id: number } & RoleCreateRequest>({
      query: ({ id, ...roleCreateRequest }) => ({
        url: `${roles}/${id}`,
        method: 'PATCH',
        body: roleCreateRequest,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Roles', id }],
    }),
    deleteRole: build.mutation<void, number>({
      query: (id) => ({ url: `${roles}/${id}`, method: 'DELETE' }),
      invalidatesTags: (result, error, id) => [{ type: 'Roles', id }],
    }),
  }),
});

export const {
  useGetRolesQuery,
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useDeleteRoleMutation,
} = rolesApi;
