import api from './axios'
import type { ApiResponse } from '@/types/api'
import type {
  GetProductsParams,
  ProductDetail,
  ProductsPagedResponse,
  UpdateProductParams,
} from '@/types/product'

export const productApi = {
  getProducts: (params?: GetProductsParams) =>
    api.get<ProductsPagedResponse>('/Product/get-products', { params }),

  getProductById: (id: number) =>
    api.get<ApiResponse<ProductDetail>>('/Product/get-product-by-id', {
      params: { id },
    }),

  /** POST multipart/form-data — FormData содержит Images[], ProductName, Code, … */
  addProduct: (formData: FormData) =>
    api.post<ApiResponse<unknown>>('/Product/add-product', formData),

  /** PUT — параметры передаются как query string (Swagger). */
  updateProduct: (params: UpdateProductParams) =>
    api.put<ApiResponse<unknown>>('/Product/update-product', null, { params }),

  /** POST multipart — добавить изображения к существующему товару. */
  addImages: (formData: FormData) =>
    api.post<ApiResponse<unknown>>('/Product/add-image-to-product', formData),

  /** DELETE — удалить конкретное изображение. */
  deleteImage: (imageId: number) =>
    api.delete('/Product/delete-image-from-product', { params: { imageId } }),

  deleteProduct: (id: number) =>
    api.delete('/Product/delete-product', { params: { id } }),
}
