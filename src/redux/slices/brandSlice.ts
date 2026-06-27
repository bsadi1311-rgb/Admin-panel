import { createSlice } from '@reduxjs/toolkit'
import { RequestStatus } from '@/constants/enums'
import {
  fetchBrands,
  addBrand,
  updateBrand,
  deleteBrand,
} from '@/redux/thunks/brand.thunks'
import type { BrandItem } from '@/types/catalog'

interface BrandState {
  items: BrandItem[]
  status: RequestStatus
  error: string | null
  mutateStatus: RequestStatus
}

const initialState: BrandState = {
  items: [],
  status: RequestStatus.Idle,
  error: null,
  mutateStatus: RequestStatus.Idle,
}

const brandSlice = createSlice({
  name: 'brands',
  initialState,
  reducers: {
    resetMutateStatus(state) {
      state.mutateStatus = RequestStatus.Idle
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBrands.pending, (state) => {
        state.status = RequestStatus.Loading
        state.error = null
      })
      .addCase(fetchBrands.fulfilled, (state, action) => {
        state.status = RequestStatus.Succeeded
        state.items = action.payload
      })
      .addCase(fetchBrands.rejected, (state, action) => {
        state.status = RequestStatus.Failed
        state.error = action.payload ?? 'Ошибка'
      })
      .addCase(addBrand.pending, (state) => {
        state.mutateStatus = RequestStatus.Loading
      })
      .addCase(addBrand.fulfilled, (state, action) => {
        state.mutateStatus = RequestStatus.Succeeded
        state.items = action.payload
      })
      .addCase(addBrand.rejected, (state) => {
        state.mutateStatus = RequestStatus.Idle
      })
      .addCase(updateBrand.pending, (state) => {
        state.mutateStatus = RequestStatus.Loading
      })
      .addCase(updateBrand.fulfilled, (state, action) => {
        state.mutateStatus = RequestStatus.Succeeded
        state.items = action.payload
      })
      .addCase(updateBrand.rejected, (state) => {
        state.mutateStatus = RequestStatus.Idle
      })
      .addCase(deleteBrand.pending, (state) => {
        state.mutateStatus = RequestStatus.Loading
      })
      .addCase(deleteBrand.fulfilled, (state, action) => {
        state.mutateStatus = RequestStatus.Succeeded
        state.items = state.items.filter((b) => b.id !== action.payload)
      })
      .addCase(deleteBrand.rejected, (state) => {
        state.mutateStatus = RequestStatus.Idle
      })
  },
})

export const { resetMutateStatus: resetBrandMutate } = brandSlice.actions
export default brandSlice.reducer
