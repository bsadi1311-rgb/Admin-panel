import { createSlice } from '@reduxjs/toolkit'
import { RequestStatus } from '@/constants/enums'
import {
  fetchSubCategories,
  addSubCategory,
  updateSubCategory,
  deleteSubCategory,
} from '@/redux/thunks/subcategory.thunks'
import type { SubCategoryItem } from '@/types/catalog'

interface SubCategoryState {
  items: SubCategoryItem[]
  status: RequestStatus
  error: string | null
  mutateStatus: RequestStatus
}

const initialState: SubCategoryState = {
  items: [],
  status: RequestStatus.Idle,
  error: null,
  mutateStatus: RequestStatus.Idle,
}

const subCategorySlice = createSlice({
  name: 'subcategories',
  initialState,
  reducers: {
    resetMutateStatus(state) {
      state.mutateStatus = RequestStatus.Idle
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubCategories.pending, (state) => {
        state.status = RequestStatus.Loading
        state.error = null
      })
      .addCase(fetchSubCategories.fulfilled, (state, action) => {
        state.status = RequestStatus.Succeeded
        state.items = action.payload
      })
      .addCase(fetchSubCategories.rejected, (state, action) => {
        state.status = RequestStatus.Failed
        state.error = action.payload ?? 'Ошибка'
      })
      .addCase(addSubCategory.pending, (state) => {
        state.mutateStatus = RequestStatus.Loading
      })
      .addCase(addSubCategory.fulfilled, (state, action) => {
        state.mutateStatus = RequestStatus.Succeeded
        state.items = action.payload
      })
      .addCase(addSubCategory.rejected, (state) => {
        state.mutateStatus = RequestStatus.Idle
      })
      .addCase(updateSubCategory.pending, (state) => {
        state.mutateStatus = RequestStatus.Loading
      })
      .addCase(updateSubCategory.fulfilled, (state, action) => {
        state.mutateStatus = RequestStatus.Succeeded
        state.items = action.payload
      })
      .addCase(updateSubCategory.rejected, (state) => {
        state.mutateStatus = RequestStatus.Idle
      })
      .addCase(deleteSubCategory.pending, (state) => {
        state.mutateStatus = RequestStatus.Loading
      })
      .addCase(deleteSubCategory.fulfilled, (state, action) => {
        state.mutateStatus = RequestStatus.Succeeded
        state.items = state.items.filter((s) => s.id !== action.payload)
      })
      .addCase(deleteSubCategory.rejected, (state) => {
        state.mutateStatus = RequestStatus.Idle
      })
  },
})

export const { resetMutateStatus: resetSubCategoryMutate } =
  subCategorySlice.actions
export default subCategorySlice.reducer
