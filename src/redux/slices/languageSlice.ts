import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { STORAGE_KEYS } from '@/constants/storage'

export type Language = 'en' | 'ru' | 'tj'

const getInitialLanguage = (): Language => {
  const saved = localStorage.getItem(STORAGE_KEYS.LANG)
  if (saved === 'ru' || saved === 'tj') return saved
  return 'en'
}

interface LanguageState {
  language: Language
}

const initialState: LanguageState = {
  language: getInitialLanguage(),
}

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<Language>) {
      state.language = action.payload
      localStorage.setItem(STORAGE_KEYS.LANG, action.payload)
    },
  },
})

export const { setLanguage } = languageSlice.actions
export default languageSlice.reducer
