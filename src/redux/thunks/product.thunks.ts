import { createAsyncThunk } from '@reduxjs/toolkit'
import { isAxiosError } from 'axios'
import { productApi } from '@/api/product.api'
import type {
  GetProductsParams,
  ProductListItem,
  RefBrand,
  RefColor,
} from '@/types/product'
import type { ApiResponse } from '@/types/api'

export interface FetchProductsResult {
  items: ProductListItem[]
  /** Справочники приходят вместе со списком — переиспользуем в фильтрах/форме. */
  colors: RefColor[]
  brands: RefBrand[]
  totalRecord: number
  totalPage: number
  pageNumber: number
  pageSize: number
}

/** GET /Product/get-products с поддержкой фильтрации и пагинации (ТЗ §7.6). */
export const fetchProducts = createAsyncThunk<
  FetchProductsResult,
  GetProductsParams | undefined,
  { rejectValue: string }
>('products/fetchProducts', async (params, { rejectWithValue }) => {
  try {
    const { data } = await productApi.getProducts(params)
    // data.data — объект { products, colors, brands, minMaxPrice }, а не массив.
    return {
      items: data.data?.products ?? [],
      colors: data.data?.colors ?? [],
      brands: data.data?.brands ?? [],
      totalRecord: data.totalRecord,
      totalPage: data.totalPage,
      pageNumber: data.pageNumber,
      pageSize: data.pageSize,
    }
  } catch (error) {
    if (isAxiosError<ApiResponse<unknown>>(error)) {
      return rejectWithValue(
        error.response?.data?.errors?.[0] ?? 'Ошибка загрузки товаров',
      )
    }
    return rejectWithValue('Ошибка загрузки товаров')
  }
})

/** DELETE /Product/delete-product?id=N (ТЗ §7.6). Возвращает id удалённого товара. */
export const deleteProduct = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>('products/deleteProduct', async (id, { rejectWithValue }) => {
  try {
    await productApi.deleteProduct(id)
    return id
  } catch (error) {
    if (isAxiosError(error)) {
      return rejectWithValue(
        (error.response?.data as { errors?: string[] })?.errors?.[0] ??
          'Ошибка удаления товара',
      )
    }
    return rejectWithValue('Ошибка удаления товара')
  }
})
