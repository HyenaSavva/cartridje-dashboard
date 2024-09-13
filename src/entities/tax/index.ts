/* eslint-disable import/no-internal-modules */
export {
  useGetTaxesQuery,
  useGetTaxQuery,
  useCreateTaxMutation,
  useUpdateTaxMutation,
  useDeleteTaxMutation,
} from './api/tax-api';
export type {
  Tax,
  TaxRequest,
  CreateTaxRequest,
  DeleteTaxRequest,
  UpdateTaxRequest,
  TaxByIdRequest,
} from './model';
export { TaxType, StatusSeverity } from './model';
