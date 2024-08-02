/* eslint-disable import/no-internal-modules */
export {
  useGetManufacturersQuery,
  useCreateManufacturerMutation,
  useDeleteManufacturerMutation,
  usePatchManufacturerMutation,
} from './api/manufacturers-api';
export type { Manufacturer, ManufacturerCreateRequest } from './model';
