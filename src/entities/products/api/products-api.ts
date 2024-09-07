import { baseApi } from '@/shared/api';
import type { Product, ProductRequest } from '../model';

const products = '/products';

export const productsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProducts: build.query<Product[], void>({
      query: () => products,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Products' as const, id })),
              { type: 'Products', id: 'LIST' },
            ]
          : [{ type: 'Products', id: 'LIST' }],
    }),
    getProduct: build.query<Product, { id: number }>({
      query: ({ id }) => `${products}/${id}`,
      providesTags: (result, error, { id }) => [{ type: 'Products', id }],
    }),
    createProduct: build.mutation<Product, ProductRequest>({
      query: (credentials) => ({
        method: 'POST',
        url: products,
        body: credentials,
      }),
      invalidatesTags: [{ type: 'Products', id: 'LIST' }],
    }),
    updateProduct: build.mutation<Product, { id: number } & ProductRequest>({
      query: ({ id, ...productRequest }) => ({
        method: 'PATCH',
        url: `${products}/${id}`,
        body: productRequest,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Products', id }],
    }),
    deleteProduct: build.mutation<void, { id: number }>({
      query: ({ id }) => ({ method: 'DELETE', url: `${products}/${id}` }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Products', id }],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
