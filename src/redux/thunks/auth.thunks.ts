import { createAsyncThunk } from '@reduxjs/toolkit'
import { isAxiosError } from 'axios'
import { authApi } from '@/api/auth.api'
import { decodeToken } from '@/utils/jwt'
import { STORAGE_KEYS } from '@/constants/storage'
import type { ApiResponse } from '@/types/api'
import type { AuthUser, LoginCredentials, RegisterDto } from '@/types/auth'

interface LoginResult {
  token: string
  user: AuthUser
}

/** Извлекает токен из `data`: строка напрямую или поле объекта (token/accessToken). */
function extractToken(data: unknown): string | null {
  if (typeof data === 'string') return data
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>
    const candidate = obj.token ?? obj.accessToken ?? obj.jwt
    if (typeof candidate === 'string') return candidate
  }
  return null
}

/** login: POST /Account/login → декод JWT → сохранение токена (ТЗ §7.1, §9.2). */
export const login = createAsyncThunk<
  LoginResult,
  LoginCredentials,
  { rejectValue: string }
>('auth/login', async ({ userName, password }, { rejectWithValue }) => {
  try {
    // API /Account/login аутентифицирует по userName (вход по email → 400).
    const { data } = await authApi.login({ userName, password })
    const token = extractToken(data.data)
    if (!token) return rejectWithValue('Не удалось получить токен')

    const user = decodeToken(token)
    if (!user) return rejectWithValue('Некорректный токен')

    localStorage.setItem(STORAGE_KEYS.TOKEN, token)
    return { token, user }
  } catch (error) {
    if (isAxiosError<ApiResponse<unknown>>(error)) {
      return rejectWithValue(
        error.response?.data?.errors?.[0] ?? 'Ошибка авторизации',
      )
    }
    return rejectWithValue('Ошибка авторизации')
  }
})

/** register: POST /Account/register → создание аккаунта (без авто-логина, ТЗ §9.1). */
export const register = createAsyncThunk<
  true,
  RegisterDto,
  { rejectValue: string }
>('auth/register', async (payload, { rejectWithValue }) => {
  try {
    await authApi.register(payload)
    return true
  } catch (error) {
    if (isAxiosError<ApiResponse<unknown>>(error)) {
      return rejectWithValue(
        error.response?.data?.errors?.[0] ?? 'Ошибка регистрации',
      )
    }
    return rejectWithValue('Ошибка регистрации')
  }
})
