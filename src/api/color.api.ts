import api from './axios'
import type { PagedResponse, ApiResponse } from '@/types/api'
import type { ColorItem } from '@/types/catalog'

export const colorApi = {
  getColors: (params?: { ColorName?: string; PageNumber?: number; PageSize?: number }) =>
    api.get<PagedResponse<ColorItem>>('/Color/get-colors', { params }),

  addColor: (colorName: string) =>
    api.post<ApiResponse<unknown>>('/Color/add-color', null, {
      params: { ColorName: colorName },
    }),

  /** PUT — Id + ColorName (query params). */
  updateColor: (id: number, colorName: string) =>
    api.put<ApiResponse<unknown>>('/Color/update-color', null, {
      params: { Id: id, ColorName: colorName },
    }),

  deleteColor: (id: number) =>
    api.delete('/Color/delete-color', { params: { id } }),
}
