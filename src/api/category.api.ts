import api from './axios'
import type { ApiResponse } from '@/types/api'
import type { CategoryItem, SubCategoryItem } from '@/types/catalog'

export const categoryApi = {
  getCategories: () =>
    api.get<ApiResponse<CategoryItem[]>>('/Category/get-categories'),

  /** POST multipart — CategoryName + CategoryImage (binary). */
  addCategory: (formData: FormData) =>
    api.post<ApiResponse<unknown>>('/Category/add-category', formData),

  /** PUT multipart — Id + CategoryName + CategoryImage. */
  updateCategory: (formData: FormData) =>
    api.put<ApiResponse<unknown>>('/Category/update-category', formData),

  deleteCategory: (id: number) =>
    api.delete('/Category/delete-category', { params: { id } }),

  getSubCategories: () =>
    api.get<ApiResponse<SubCategoryItem[]>>('/SubCategory/get-sub-category'),

  /** POST — CategoryId + SubCategoryName (query params). */
  addSubCategory: (categoryId: number, subCategoryName: string) =>
    api.post<ApiResponse<unknown>>('/SubCategory/add-sub-category', null, {
      params: { CategoryId: categoryId, SubCategoryName: subCategoryName },
    }),

  /** PUT — Id + CategoryId + SubCategoryName (query params). */
  updateSubCategory: (id: number, categoryId: number, subCategoryName: string) =>
    api.put<ApiResponse<unknown>>('/SubCategory/update-sub-category', null, {
      params: { Id: id, CategoryId: categoryId, SubCategoryName: subCategoryName },
    }),

  deleteSubCategory: (id: number) =>
    api.delete('/SubCategory/delete-sub-category', { params: { id } }),
}
