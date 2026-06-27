import type { UserRole } from '@/constants/enums'

/** Тело запроса POST /Account/login (Swagger: LoginDto). */
export interface LoginDto {
  userName: string
  password: string
}

/** Учётные данные из формы логина (поле userName — API логинится по нему, не по email). */
export interface LoginCredentials {
  userName: string
  password: string
}

/** Тело запроса POST /Account/register (Swagger: RegisterDto). */
export interface RegisterDto {
  userName: string
  phoneNumber: string
  email: string
  password: string
  confirmPassword: string
}

/** Сырой payload JWT (claim-ключи .NET варьируются — нормализуется в decodeToken). */
export type JwtPayload = Record<string, unknown> & {
  exp?: number
}

/** Нормализованный пользователь, извлечённый из токена. */
export interface AuthUser {
  name: string
  email: string
  role: UserRole | string
  exp: number
}
