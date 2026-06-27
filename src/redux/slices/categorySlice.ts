import { createSlice } from '@reduxjs/toolkit'
import { RequestStatus } from '@/constants/enums'
import {
  fetchCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from '@/redux/thunks/category.thunks'
import type { CategoryItem } from '@/types/catalog'

interface CategoryState {
  items: CategoryItem[]
  status: RequestStatus
  error: string | null
  mutateStatus: RequestStatus
}

const initialState: CategoryState = {
  items: [],
  status: RequestStatus.Idle,
  error: null,
  mutateStatus: RequestStatus.Idle,
}

const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    resetMutateStatus(state) {
      state.mutateStatus = RequestStatus.Idle
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchCategories.pending, (state) => {
        state.status = RequestStatus.Loading
        state.error = null
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = RequestStatus.Succeeded
        state.items = action.payload
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = RequestStatus.Failed
        state.error = action.payload ?? 'Ошибка'
      })
      // add / update — thunk returns refreshed list
      .addCase(addCategory.pending, (state) => {
        state.mutateStatus = RequestStatus.Loading
      })
      .addCase(addCategory.fulfilled, (state, action) => {
        state.mutateStatus = RequestStatus.Succeeded
        state.items = action.payload
      })
      .addCase(addCategory.rejected, (state) => {
        state.mutateStatus = RequestStatus.Idle
      })
      .addCase(updateCategory.pending, (state) => {
        state.mutateStatus = RequestStatus.Loading
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.mutateStatus = RequestStatus.Succeeded
        state.items = action.payload
      })
      .addCase(updateCategory.rejected, (state) => {
        state.mutateStatus = RequestStatus.Idle
      })
      // delete — remove locally
      .addCase(deleteCategory.pending, (state) => {
        state.mutateStatus = RequestStatus.Loading
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.mutateStatus = RequestStatus.Succeeded
        state.items = state.items.filter((c) => c.id !== action.payload)
      })
      .addCase(deleteCategory.rejected, (state) => {
        state.mutateStatus = RequestStatus.Idle
      })
  },
})

export const { resetMutateStatus: resetCategoryMutate } = categorySlice.actions
export default categorySlice.reducer
