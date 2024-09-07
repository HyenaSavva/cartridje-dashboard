/* eslint-disable import/no-internal-modules */
export type { Product, ProductRequest } from './model';

export {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from './api/products-api';
