import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { RequestStatus } from '@/constants/enums'
import { STORAGE_KEYS } from '@/constants/storage'
import { login } from '@/redux/thunks/auth.thunks'
import { decodeToken, isTokenValid } from '@/utils/jwt'
import type { AuthUser } from '@/types/auth'

interface AuthState {
  user: AuthUser | null
  token: string | null
  isAuthenticated: boolean
  status: RequestStatus
  error: string | null
}

/** Синхронная инициализация из localStorage при старте (ТЗ §10.1). */
function bootstrapAuth(): AuthState {
  const base: AuthState = {
    user: null,
    token: null,
    isAuthenticated: false,
    status: RequestStatus.Idle,
    error: null,
  }
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN)
  if (!token) return base

  const user = decodeToken(token)
  if (user && isTokenValid(token)) {
    return { ...base, token, user, isAuthenticated: true }
  }
  // Протухший/битый токен — убираем.
  localStorage.removeItem(STORAGE_KEYS.TOKEN)
  return base
}

const initialState: AuthState = bootstrapAuth()

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /** Установить пользователя из валидного токена (AuthProvider при монтировании). */
    setCredentials(
      state,
      action: PayloadAction<{ token: string; user: AuthUser }>,
    ) {
      state.token = action.payload.token
      state.user = action.payload.user
      state.isAuthenticated = true
    },
    /** Полный сброс auth-состояния (logout / 401). */
    logout(state) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN)
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.status = RequestStatus.Idle
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = RequestStatus.Loading
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = RequestStatus.Succeeded
        state.token = action.payload.token
        state.user = action.payload.user
        state.isAuthenticated = true
      })
      .addCase(login.rejected, (state, action) => {
        state.status = RequestStatus.Failed
        state.error = action.payload ?? 'Ошибка авторизации'
      })
  },
})

export const { setCredentials, logout } = authSlice.actions
export default authSlice.reducer
