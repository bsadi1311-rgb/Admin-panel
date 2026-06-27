import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import themeReducer from './slices/themeSlice'
import languageReducer from './slices/languageSlice'
import loadingReducer from './slices/loadingSlice'
import productReducer from './slices/productSlice'
import categoryReducer from './slices/categorySlice'
import subCategoryReducer from './slices/subCategorySlice'
import brandReducer from './slices/brandSlice'
import userReducer from './slices/userSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    language: languageReducer,
    loading: loadingReducer,
    products: productReducer,
    categories: categoryReducer,
    subcategories: subCategoryReducer,
    brands: brandReducer,
    users: userReducer,
    // Остальные срезы: colors, …
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
