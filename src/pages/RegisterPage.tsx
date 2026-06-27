import { useTranslation } from 'react-i18next'
import RegisterForm from '@/components/forms/RegisterForm'

export default function RegisterPage() {
  const { t } = useTranslation()
  return (
    <div className="w-full max-w-sm space-y-6 p-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold">{t('auth.register')}</h1>
        <p className="text-sm text-muted-foreground">
          {t('auth.registerSubtitle')}
        </p>
      </div>
      <RegisterForm />
    </div>
  )
}
