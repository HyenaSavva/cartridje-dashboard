import { baseApi } from '@/shared/api';
import {
  Tax,
  CreateTaxRequest,
  DeleteTaxRequest,
  TaxByIdRequest,
  UpdateTaxRequest,
} from '../model';

const taxes = '/taxes';

export const taxApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTaxes: build.query<Tax[], void>({
      query: () => `${taxes}`,
      providesTags: (result) =>
        result ? result.map(({ id }) => ({ id, type: 'Taxes' })) : [{ type: 'Taxes' }],
    }),
    getTax: build.query<Tax, TaxByIdRequest>({
      query: ({ id }) => `${taxes}/${id}`,
      providesTags: (result) =>
        result ? [{ type: 'Taxes', id: result?.id }] : [{ type: 'Taxes' }],
    }),
    createTax: build.mutation<Tax, CreateTaxRequest>({
      query: (taxCreateRequest) => ({ url: `${taxes}`, method: 'POST', body: taxCreateRequest }),
      invalidatesTags: [{ type: 'Taxes' }],
    }),
    updateTax: build.mutation<Tax, UpdateTaxRequest>({
      query: ({ id, ...taxUpdateRequest }) => ({
        url: `${taxes}/${id}`,
        method: 'PATCH',
        body: taxUpdateRequest,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Taxes', id }],
    }),
    deleteTax: build.mutation<Tax, DeleteTaxRequest>({
      query: ({ id }) => ({ url: `${taxes}/${id}`, method: 'DELETE' }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Taxes', id }],
    }),
  }),
});

export const {
  useGetTaxesQuery,
  useGetTaxQuery,
  useCreateTaxMutation,
  useUpdateTaxMutation,
  useDeleteTaxMutation,
} = taxApi;
