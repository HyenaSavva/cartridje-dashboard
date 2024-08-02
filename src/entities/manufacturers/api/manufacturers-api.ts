import { baseApi } from '@/shared/api';
import type { ManufacturerCreateRequest, Manufacturer } from '../model';

const manufacturer = '/manufacturers';

export const manufacturersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getManufacturers: build.query<Manufacturer[], void>({
      query: () => ({ url: manufacturer }),
    }),
    createManufacturer: build.mutation<Manufacturer, ManufacturerCreateRequest>({
      query: (data) => ({ url: manufacturer, method: 'POST', body: data }),
    }),
    deleteManufacturer: build.mutation<void, number>({
      query: (id) => ({ url: `${manufacturer}/${id}`, method: 'DELETE' }),
    }),
    patchManufacturer: build.mutation<
      Manufacturer,
      { id: number; data: ManufacturerCreateRequest }
    >({
      query: ({ id, data }) => ({ url: `${manufacturer}/${id}`, method: 'PATCH', body: data }),
    }),
  }),
});

export const {
  useGetManufacturersQuery,
  useCreateManufacturerMutation,
  useDeleteManufacturerMutation,
  usePatchManufacturerMutation,
} = manufacturersApi;
