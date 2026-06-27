import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { STORAGE_KEYS } from '@/constants/storage'
import en from './locales/en.json'
import ru from './locales/ru.json'
import tj from './locales/tj.json'

export const SUPPORTED_LANGUAGES = ['en', 'ru', 'tj'] as const
export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number]

function getInitialLanguage(): AppLanguage {
  const saved = localStorage.getItem(STORAGE_KEYS.LANG)
  if (saved === 'ru' || saved === 'tj' || saved === 'en') return saved
  return 'en'
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ru: { translation: ru },
    tj: { translation: tj },
  },
  lng: getInitialLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
