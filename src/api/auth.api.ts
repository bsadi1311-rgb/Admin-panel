import api from './axios'
import type { ApiResponse } from '@/types/api'
import type { LoginDto, RegisterDto } from '@/types/auth'

/**
 * POST /Account/login → JWT.
 * Схема ответа в Swagger не описана; `data` обрабатываем как токен-строку
 * (с защитой от варианта-объекта в thunk).
 */
export const authApi = {
  login: (payload: LoginDto) =>
    api.post<ApiResponse<unknown>>('/Account/login', payload),

  /** POST /Account/register → создание аккаунта (опционально, ТЗ §9.1). */
  register: (payload: RegisterDto) =>
    api.post<ApiResponse<unknown>>('/Account/register', payload),
}
