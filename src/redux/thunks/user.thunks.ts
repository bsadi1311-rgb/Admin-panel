import { createAsyncThunk } from '@reduxjs/toolkit'
import { isAxiosError } from 'axios'
import { userApi } from '@/api/user.api'
import type { GetUsersParams, UserProfile } from '@/types/user'
import type { ApiResponse } from '@/types/api'

export interface FetchUsersResult {
  items: UserProfile[]
  totalRecord: number
  totalPage: number
  pageNumber: number
  pageSize: number
}

function errMsg(error: unknown, fallback: string): string {
  if (isAxiosError<ApiResponse<unknown>>(error)) {
    return error.response?.data?.errors?.[0] ?? fallback
  }
  return fallback
}

export const fetchUsers = createAsyncThunk<
  FetchUsersResult,
  GetUsersParams | undefined,
  { rejectValue: string }
>('users/fetchUsers', async (params, { rejectWithValue }) => {
  try {
    const { data } = await userApi.getUsers(params)
    return {
      items: data.data ?? [],
      totalRecord: data.totalRecord,
      totalPage: data.totalPage,
      pageNumber: data.pageNumber,
      pageSize: data.pageSize,
    }
  } catch (error) {
    return rejectWithValue(errMsg(error, 'Ошибка загрузки пользователей'))
  }
})

export const deleteUser = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('users/deleteUser', async (id, { rejectWithValue }) => {
  try {
    await userApi.deleteUser(id)
    return id
  } catch (error) {
    return rejectWithValue(errMsg(error, 'Ошибка удаления пользователя'))
  }
})

interface RoleMutation {
  userId: string
  roleId: string
  roleName: string
}

export const assignRole = createAsyncThunk<
  RoleMutation,
  RoleMutation,
  { rejectValue: string }
>('users/assignRole', async (payload, { rejectWithValue }) => {
  try {
    await userApi.addRole(payload.userId, payload.roleId)
    return payload
  } catch (error) {
    return rejectWithValue(errMsg(error, 'Не удалось назначить роль'))
  }
})

export const revokeRole = createAsyncThunk<
  RoleMutation,
  RoleMutation,
  { rejectValue: string }
>('users/revokeRole', async (payload, { rejectWithValue }) => {
  try {
    await userApi.removeRole(payload.userId, payload.roleId)
    return payload
  } catch (error) {
    return rejectWithValue(errMsg(error, 'Не удалось снять роль'))
  }
})
