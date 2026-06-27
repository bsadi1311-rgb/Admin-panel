import { createSlice } from '@reduxjs/toolkit'
import { RequestStatus } from '@/constants/enums'
import { fetchProducts, deleteProduct } from '@/redux/thunks/product.thunks'
import type { ProductListItem, RefBrand, RefColor } from '@/types/product'

interface ProductState {
  items: ProductListItem[]
  /** Справочники из ответа get-products — для фильтров. */
  colors: RefColor[]
  brands: RefBrand[]
  totalRecord: number
  totalPage: number
  pageNumber: number
  pageSize: number
  status: RequestStatus
  error: string | null
  deleteStatus: RequestStatus
}

const initialState: ProductState = {
  items: [],
  colors: [],
  brands: [],
  totalRecord: 0,
  totalPage: 1,
  pageNumber: 1,
  pageSize: 10,
  status: RequestStatus.Idle,
  error: null,
  deleteStatus: RequestStatus.Idle,
}

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    resetDeleteStatus(state) {
      state.deleteStatus = RequestStatus.Idle
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = RequestStatus.Loading
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = RequestStatus.Succeeded
        state.items = action.payload.items
        state.colors = action.payload.colors
        state.brands = action.payload.brands
        state.totalRecord = action.payload.totalRecord
        state.totalPage = action.payload.totalPage
        state.pageNumber = action.payload.pageNumber
        state.pageSize = action.payload.pageSize
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = RequestStatus.Failed
        state.error = action.payload ?? 'Ошибка загрузки товаров'
      })
      .addCase(deleteProduct.pending, (state) => {
        state.deleteStatus = RequestStatus.Loading
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.deleteStatus = RequestStatus.Succeeded
        state.items = state.items.filter((item) => item.id !== action.payload)
        if (state.totalRecord > 0) state.totalRecord -= 1
      })
      .addCase(deleteProduct.rejected, (state) => {
        state.deleteStatus = RequestStatus.Idle
      })
  },
})

export const { resetDeleteStatus } = productSlice.actions
export default productSlice.reducer
