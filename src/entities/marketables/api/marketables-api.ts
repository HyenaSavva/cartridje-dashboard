import { baseApi } from '@/shared/api';
import { Marketable, MarketableByIdRequest, UpdateMarketableRequest } from '../model';

const marketables = '/marketables';

export const marketablesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMarketables: build.query<Marketable[], void>({
      query: () => `${marketables}`,
      providesTags: (result) =>
        result ? result.map(({ id }) => ({ id, type: 'Marketable' })) : [{ type: 'Marketable' }],
    }),
    getMarketable: build.query<Marketable, MarketableByIdRequest>({
      query: ({ id }) => `${marketables}/${id}`,
      providesTags: (result) =>
        result ? [{ type: 'Marketable', id: result?.id }] : [{ type: 'Marketable' }],
    }),
    updateMarketables: build.mutation<Marketable, UpdateMarketableRequest>({
      query: ({ id, ...marketableUpdateRequest }) => ({
        url: `${marketables}/${id}`,
        method: 'PATCH',
        body: marketableUpdateRequest,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Marketable', id }],
    }),
  }),
});

export const { useGetMarketableQuery, useGetMarketablesQuery, useUpdateMarketablesMutation } =
  marketablesApi;
