import { createAsyncThunk } from '@reduxjs/toolkit'
import { isAxiosError } from 'axios'
import { categoryApi } from '@/api/category.api'
import type { SubCategoryItem } from '@/types/catalog'
import type { ApiResponse } from '@/types/api'

type SubCategoryItems = SubCategoryItem[]

async function refetchSubCategories(): Promise<SubCategoryItems> {
  const res = await categoryApi.getSubCategories()
  return res.data.data ?? []
}

function errMsg(error: unknown, fallback: string): string {
  if (isAxiosError<ApiResponse<unknown>>(error)) {
    return error.response?.data?.errors?.[0] ?? fallback
  }
  return fallback
}

export const fetchSubCategories = createAsyncThunk<
  SubCategoryItems,
  void,
  { rejectValue: string }
>('subcategories/fetch', async (_, { rejectWithValue }) => {
  try {
    return await refetchSubCategories()
  } catch (error) {
    return rejectWithValue(errMsg(error, 'Ошибка загрузки подкатегорий'))
  }
})

export const addSubCategory = createAsyncThunk<
  SubCategoryItems,
  { categoryId: number; name: string },
  { rejectValue: string }
>('subcategories/add', async ({ categoryId, name }, { rejectWithValue }) => {
  try {
    await categoryApi.addSubCategory(categoryId, name)
    return await refetchSubCategories()
  } catch (error) {
    return rejectWithValue(errMsg(error, 'Ошибка создания подкатегории'))
  }
})

export const updateSubCategory = createAsyncThunk<
  SubCategoryItems,
  { id: number; categoryId: number; name: string },
  { rejectValue: string }
>('subcategories/update', async ({ id, categoryId, name }, { rejectWithValue }) => {
  try {
    await categoryApi.updateSubCategory(id, categoryId, name)
    return await refetchSubCategories()
  } catch (error) {
    return rejectWithValue(errMsg(error, 'Ошибка обновления подкатегории'))
  }
})

export const deleteSubCategory = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>('subcategories/delete', async (id, { rejectWithValue }) => {
  try {
    await categoryApi.deleteSubCategory(id)
    return id
  } catch (error) {
    return rejectWithValue(errMsg(error, 'Ошибка удаления подкатегории'))
  }
})
