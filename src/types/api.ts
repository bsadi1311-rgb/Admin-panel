/**
 * Стандартный формат ответа API (ТЗ §4.5).
 */
export interface ApiResponse<T> {
  data: T | null
  errors: string[]
  statusCode: number
}

/**
 * Ответ со списком + метаданные пагинации (ТЗ §4.5).
 */
export interface PagedResponse<T> {
  data: T[] | null
  errors: string[]
  statusCode: number
  pageNumber: number
  pageSize: number
  totalPage: number
  totalRecord: number
}

/**
 * Базовые параметры пагинации для GET-списков.
 */
export interface PaginationParams {
  PageNumber?: number
  PageSize?: number
}
