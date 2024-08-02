import { baseApi } from '@/shared/api';
import type { Category, CategoryCreateRequest } from '../model';

const categories = '/categories';

export const categoryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCategories: build.query<Category[], void>({
      query: () => categories,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Categories' as const, id })),
              { type: 'Categories', id: 'LIST' },
            ]
          : [{ type: 'Categories', id: 'LIST' }],
    }),
    createCategory: build.mutation<Category, CategoryCreateRequest>({
      query: (categoryCreateRequest) => ({
        url: categories,
        method: 'POST',
        body: categoryCreateRequest,
      }),
      invalidatesTags: [{ type: 'Categories', id: 'LIST' }],
    }),

    updateCategory: build.mutation<Category, { id: number } & CategoryCreateRequest>({
      query: ({ id, ...categoryUpdateRequest }) => ({
        url: `${categories}/${id}`,
        method: 'PATCH',
        body: categoryUpdateRequest,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Categories', id }],
    }),
    deleteCategory: build.mutation<void, number>({
      query: (id) => ({
        url: `${categories}/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [{ type: 'Categories', id }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoryApi;
