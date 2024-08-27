/* eslint-disable import/no-internal-modules */
export {
  useGetManufacturersQuery,
  useCreateManufacturerMutation,
  useDeleteManufacturerMutation,
  useUpdateManufacturerMutation,
} from './api/manufacturers-api';
export type { Manufacturer, ManufacturerCreateRequest } from './model';
