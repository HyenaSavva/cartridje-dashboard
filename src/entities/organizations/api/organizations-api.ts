import { baseApi } from '@/shared/api';
import { Organization, OrganizationCreateRequest } from '../model';

const organizations = '/organizations';

export const organizationsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getOrganizations: build.query<Organization[], void>({
      query: () => organizations,
    }),
    createOrganization: build.mutation<Organization, OrganizationCreateRequest>({
      query: (body) => ({
        url: organizations,
        method: 'POST',
        body,
      }),
    }),
    updateOrganization: build.mutation<Organization, OrganizationCreateRequest & { id: number }>({
      query: ({ id, ...body }) => ({
        url: `${organizations}/${id}`,
        method: 'PATCH',
        body,
      }),
    }),
    deleteOrganization: build.mutation<void, number>({
      query: (id) => ({
        url: `${organizations}/${id}`,
        method: 'DELETE',
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetOrganizationsQuery,
  useCreateOrganizationMutation,
  useUpdateOrganizationMutation,
  useDeleteOrganizationMutation,
} = organizationsApi;
