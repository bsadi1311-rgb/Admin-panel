import api from './axios'
import type { ApiResponse, PagedResponse } from '@/types/api'
import type { BrandItem } from '@/types/catalog'

export const brandApi = {
  getBrands: (params?: { BrandName?: string; BrandId?: number; PageNumber?: number; PageSize?: number }) =>
    api.get<PagedResponse<BrandItem>>('/Brand/get-brands', { params }),

  /** POST — BrandName (query param). */
  addBrand: (brandName: string) =>
    api.post<ApiResponse<unknown>>('/Brand/add-brand', null, {
      params: { BrandName: brandName },
    }),

  /** PUT — Id + BrandName (query params). */
  updateBrand: (id: number, brandName: string) =>
    api.put<ApiResponse<unknown>>('/Brand/update-brand', null, {
      params: { Id: id, BrandName: brandName },
    }),

  deleteBrand: (id: number) =>
    api.delete('/Brand/delete-brand', { params: { id } }),
}
