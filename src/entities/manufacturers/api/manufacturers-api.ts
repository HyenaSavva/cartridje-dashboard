import { baseApi } from '@/shared/api';
import type { ManufacturerCreateRequest, Manufacturer } from '../model';

const manufacturers = '/manufacturers';

export const manufacturersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getManufacturer: build.query<Manufacturer, number>({
      query: (id) => ({ url: `${manufacturers}/${id}` }),
      providesTags: (result, error, id) => [{ type: 'Manufacturers', id }],
    }),
    getManufacturers: build.query<Manufacturer[], void>({
      query: () => ({ url: manufacturers }),
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Manufacturers' as const, id })),
              { type: 'Manufacturers', id: 'LIST' },
            ]
          : [{ type: 'Manufacturers', id: 'LIST' }],
    }),
    createManufacturer: build.mutation<Manufacturer, ManufacturerCreateRequest>({
      query: (data) => ({ url: manufacturers, method: 'POST', body: data }),
      invalidatesTags: [{ type: 'Manufacturers', id: 'LIST' }],
    }),
    updateManufacturer: build.mutation<Manufacturer, { id: number } & ManufacturerCreateRequest>({
      query: ({ id, ...manufacturerUpdateRequest }) => ({
        url: `${manufacturers}/${id}`,
        method: 'PATCH',
        body: manufacturerUpdateRequest,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Manufacturers', id }],
    }),
    deleteManufacturer: build.mutation<void, number>({
      query: (id) => ({ url: `${manufacturers}/${id}`, method: 'DELETE' }),
      invalidatesTags: (result, error, id) => [{ type: 'Manufacturers', id }],
    }),
  }),
});

export const {
  useGetManufacturersQuery,
  useCreateManufacturerMutation,
  useUpdateManufacturerMutation,
  useDeleteManufacturerMutation,
} = manufacturersApi;
