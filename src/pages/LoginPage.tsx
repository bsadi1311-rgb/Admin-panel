import { useTranslation } from 'react-i18next'
import LoginForm from '@/components/forms/LoginForm'

export default function LoginPage() {
  const { t } = useTranslation()
  return (
    <div className="w-full max-w-sm space-y-6 p-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold">{t('auth.login')}</h1>
        <p className="text-sm text-muted-foreground">{t('auth.loginSubtitle')}</p>
      </div>
      <LoginForm />
    </div>
  )
}
