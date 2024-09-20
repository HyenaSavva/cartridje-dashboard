import { baseApi } from '@/shared/api';
import { Market, MarketByIdRequest, UpdateMarketRequest } from '../model';

const markets = '/markets';

export const marketPlacesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMarkets: build.query<Market[], void>({
      query: () => `${markets}`,
      providesTags: (result) =>
        result ? result.map(({ id }) => ({ id, type: 'Markets' })) : [{ type: 'Markets' }],
    }),
    getMarket: build.query<Market, MarketByIdRequest>({
      query: ({ id }) => `${markets}/${id}`,
      providesTags: (result) =>
        result ? [{ type: 'Markets', id: result?.id }] : [{ type: 'Markets' }],
    }),
    updateMarket: build.mutation<Market, UpdateMarketRequest>({
      query: ({ id, ...marketUpdateRequest }) => ({
        url: `${markets}/${id}`,
        method: 'PATCH',
        body: marketUpdateRequest,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Markets', id }],
    }),
  }),
});

export const { useGetMarketsQuery, useGetMarketQuery, useUpdateMarketMutation } = marketPlacesApi;
