import axios, {
  AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'
import { toast } from 'react-toastify'
import { ENV } from '@/config/env'
import { STORAGE_KEYS } from '@/constants/storage'
import { ROUTES } from '@/constants/routes'
import type { ApiResponse } from '@/types/api'

const api = axios.create({
  baseURL: ENV.API_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

/* ── Request interceptor (ТЗ §4.2) ── */
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  // Для FormData — отдать управление content-type браузеру (multipart с boundary).
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type']
  }
  return config
})

/* ── Response interceptor (ТЗ §4.3, §18.2) ── */
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<ApiResponse<unknown>>) => {
    // Нет ответа от сервера — сетевая ошибка.
    if (!error.response) {
      toast.error('Нет подключения')
      return Promise.reject(error)
    }

    const { status, data } = error.response
    const apiMessage = data?.errors?.[0]

    switch (status) {
      case 401:
        localStorage.removeItem(STORAGE_KEYS.TOKEN)
        toast.warning('Сессия истекла')
        // Полный редирект сбрасывает Redux-состояние при перезагрузке.
        if (window.location.pathname !== ROUTES.LOGIN) {
          window.location.assign(ROUTES.LOGIN)
        }
        break
      case 403:
        toast.error('Доступ запрещён')
        break
      case 404:
        toast.error(apiMessage ?? 'Не найдено')
        break
      case 500:
        toast.error('Ошибка сервера. Попробуйте позже')
        break
      default:
        toast.error(apiMessage ?? 'Что-то пошло не так')
    }

    return Promise.reject(error)
  },
)

export default api
