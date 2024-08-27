import { baseApi } from '@/shared/api';
import type { ManufacturerCreateRequest, Manufacturer } from '../model';

const manufacturer = '/manufacturers';

export const manufacturersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getManufacturers: build.query<Manufacturer[], void>({
      query: () => ({ url: manufacturer }),
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Manufacturers' as const, id })),
              { type: 'Manufacturers', id: 'LIST' },
            ]
          : [{ type: 'Manufacturers', id: 'LIST' }],
    }),
    createManufacturer: build.mutation<Manufacturer, ManufacturerCreateRequest>({
      query: (data) => ({ url: manufacturer, method: 'POST', body: data }),
      invalidatesTags: [{ type: 'Manufacturers', id: 'LIST' }],
    }),
    updateManufacturer: build.mutation<Manufacturer, { id: number } & ManufacturerCreateRequest>({
      query: ({ id, ...manufacturerUpdateRequest }) => ({
        url: `${manufacturer}/${id}`,
        method: 'PATCH',
        body: manufacturerUpdateRequest,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Manufacturers', id }],
    }),
    deleteManufacturer: build.mutation<void, number>({
      query: (id) => ({ url: `${manufacturer}/${id}`, method: 'DELETE' }),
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
