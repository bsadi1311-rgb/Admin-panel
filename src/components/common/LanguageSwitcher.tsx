import { Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { setLanguage, type Language } from '@/redux/slices/languageSlice'

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
  { code: 'tj', label: 'Тоҷикӣ' },
]

/** Переключатель языка EN/RU/TJ (ТЗ §11). Меняет и Redux-стейт, и i18next. */
export default function LanguageSwitcher() {
  const dispatch = useAppDispatch()
  const { t, i18n } = useTranslation()
  const current = useAppSelector((state) => state.language.language)

  const change = (code: Language) => {
    dispatch(setLanguage(code))
    void i18n.changeLanguage(code)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={t('header.language')}>
          <Languages className="size-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {LANGUAGES.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => change(lang.code)}
            className={current === lang.code ? 'font-semibold' : undefined}
          >
            {lang.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
