import { createSlice } from '@reduxjs/toolkit'
import { RequestStatus } from '@/constants/enums'
import {
  fetchUsers,
  deleteUser,
  assignRole,
  revokeRole,
} from '@/redux/thunks/user.thunks'
import type { UserProfile } from '@/types/user'

interface UserState {
  items: UserProfile[]
  totalRecord: number
  totalPage: number
  pageNumber: number
  pageSize: number
  status: RequestStatus
  error: string | null
  mutateStatus: RequestStatus
}

const initialState: UserState = {
  items: [],
  totalRecord: 0,
  totalPage: 1,
  pageNumber: 1,
  pageSize: 10,
  status: RequestStatus.Idle,
  error: null,
  mutateStatus: RequestStatus.Idle,
}

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    resetUserMutate(state) {
      state.mutateStatus = RequestStatus.Idle
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = RequestStatus.Loading
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = RequestStatus.Succeeded
        state.items = action.payload.items
        state.totalRecord = action.payload.totalRecord
        state.totalPage = action.payload.totalPage
        state.pageNumber = action.payload.pageNumber
        state.pageSize = action.payload.pageSize
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = RequestStatus.Failed
        state.error = action.payload ?? 'Ошибка'
      })
      .addCase(deleteUser.pending, (state) => {
        state.mutateStatus = RequestStatus.Loading
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.mutateStatus = RequestStatus.Succeeded
        state.items = state.items.filter((u) => u.userId !== action.payload)
        if (state.totalRecord > 0) state.totalRecord -= 1
      })
      .addCase(deleteUser.rejected, (state) => {
        state.mutateStatus = RequestStatus.Idle
      })
      // Назначение/снятие роли — оптимистично обновляем userRoles в списке.
      .addCase(assignRole.fulfilled, (state, action) => {
        const user = state.items.find((u) => u.userId === action.payload.userId)
        if (user && !user.userRoles.some((r) => r.id === action.payload.roleId)) {
          user.userRoles.push({
            id: action.payload.roleId,
            name: action.payload.roleName,
          })
        }
      })
      .addCase(revokeRole.fulfilled, (state, action) => {
        const user = state.items.find((u) => u.userId === action.payload.userId)
        if (user) {
          user.userRoles = user.userRoles.filter(
            (r) => r.id !== action.payload.roleId,
          )
        }
      })
  },
})

export const { resetUserMutate } = userSlice.actions
export default userSlice.reducer
