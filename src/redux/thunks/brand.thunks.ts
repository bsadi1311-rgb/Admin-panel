import { createAsyncThunk } from '@reduxjs/toolkit'
import { isAxiosError } from 'axios'
import { brandApi } from '@/api/brand.api'
import type { BrandItem } from '@/types/catalog'
import type { ApiResponse } from '@/types/api'

type BrandItems = BrandItem[]

const ALL = { PageSize: 500 } as const

async function refetchBrands(): Promise<BrandItems> {
  const res = await brandApi.getBrands(ALL)
  return res.data.data ?? []
}

export const fetchBrands = createAsyncThunk<
  BrandItems,
  void,
  { rejectValue: string }
>('brands/fetch', async (_, { rejectWithValue }) => {
  try {
    return await refetchBrands()
  } catch (error) {
    if (isAxiosError<ApiResponse<unknown>>(error)) {
      return rejectWithValue(error.response?.data?.errors?.[0] ?? 'Ошибка загрузки')
    }
    return rejectWithValue('Ошибка загрузки брендов')
  }
})

export const addBrand = createAsyncThunk<
  BrandItems,
  string,
  { rejectValue: string }
>('brands/add', async (name, { rejectWithValue }) => {
  try {
    await brandApi.addBrand(name)
    return await refetchBrands()
  } catch (error) {
    if (isAxiosError<ApiResponse<unknown>>(error)) {
      return rejectWithValue(error.response?.data?.errors?.[0] ?? 'Ошибка создания')
    }
    return rejectWithValue('Ошибка создания бренда')
  }
})

export const updateBrand = createAsyncThunk<
  BrandItems,
  { id: number; name: string },
  { rejectValue: string }
>('brands/update', async ({ id, name }, { rejectWithValue }) => {
  try {
    await brandApi.updateBrand(id, name)
    return await refetchBrands()
  } catch (error) {
    if (isAxiosError<ApiResponse<unknown>>(error)) {
      return rejectWithValue(error.response?.data?.errors?.[0] ?? 'Ошибка обновления')
    }
    return rejectWithValue('Ошибка обновления бренда')
  }
})

export const deleteBrand = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>('brands/delete', async (id, { rejectWithValue }) => {
  try {
    await brandApi.deleteBrand(id)
    return id
  } catch (error) {
    if (isAxiosError<ApiResponse<unknown>>(error)) {
      return rejectWithValue(error.response?.data?.errors?.[0] ?? 'Ошибка удаления')
    }
    return rejectWithValue('Ошибка удаления бренда')
  }
})
