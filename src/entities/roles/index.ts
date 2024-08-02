/* eslint-disable import/no-internal-modules */
export {
  useGetRolesQuery,
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useDeleteRoleMutation,
} from './api/roles-api';
export { type Role, type RoleCreateRequest, RoleName, RoleType } from './model/role-types';
