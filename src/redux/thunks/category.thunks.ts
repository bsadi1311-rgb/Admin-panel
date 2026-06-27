import { createAsyncThunk } from '@reduxjs/toolkit'
import { isAxiosError } from 'axios'
import { categoryApi } from '@/api/category.api'
import type { CategoryItem } from '@/types/catalog'
import type { ApiResponse } from '@/types/api'

type CategoryItems = CategoryItem[]

async function refetchCategories(): Promise<CategoryItems> {
  const res = await categoryApi.getCategories()
  return res.data.data ?? []
}

export const fetchCategories = createAsyncThunk<
  CategoryItems,
  void,
  { rejectValue: string }
>('categories/fetch', async (_, { rejectWithValue }) => {
  try {
    return await refetchCategories()
  } catch (error) {
    if (isAxiosError<ApiResponse<unknown>>(error)) {
      return rejectWithValue(error.response?.data?.errors?.[0] ?? 'Ошибка загрузки')
    }
    return rejectWithValue('Ошибка загрузки категорий')
  }
})

export const addCategory = createAsyncThunk<
  CategoryItems,
  { name: string; image: File },
  { rejectValue: string }
>('categories/add', async ({ name, image }, { rejectWithValue }) => {
  try {
    const fd = new FormData()
    fd.append('CategoryName', name)
    fd.append('CategoryImage', image)
    await categoryApi.addCategory(fd)
    return await refetchCategories()
  } catch (error) {
    if (isAxiosError<ApiResponse<unknown>>(error)) {
      return rejectWithValue(error.response?.data?.errors?.[0] ?? 'Ошибка создания')
    }
    return rejectWithValue('Ошибка создания категории')
  }
})

export const updateCategory = createAsyncThunk<
  CategoryItems,
  { id: number; name: string; image?: File },
  { rejectValue: string }
>('categories/update', async ({ id, name, image }, { rejectWithValue }) => {
  try {
    const fd = new FormData()
    fd.append('Id', String(id))
    fd.append('CategoryName', name)
    if (image) fd.append('CategoryImage', image)
    await categoryApi.updateCategory(fd)
    return await refetchCategories()
  } catch (error) {
    if (isAxiosError<ApiResponse<unknown>>(error)) {
      return rejectWithValue(error.response?.data?.errors?.[0] ?? 'Ошибка обновления')
    }
    return rejectWithValue('Ошибка обновления категории')
  }
})

export const deleteCategory = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>('categories/delete', async (id, { rejectWithValue }) => {
  try {
    await categoryApi.deleteCategory(id)
    return id
  } catch (error) {
    if (isAxiosError<ApiResponse<unknown>>(error)) {
      return rejectWithValue(error.response?.data?.errors?.[0] ?? 'Ошибка удаления')
    }
    return rejectWithValue('Ошибка удаления категории')
  }
})
