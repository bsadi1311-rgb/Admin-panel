import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useAppDispatch } from '@/redux/hooks'
import { login } from '@/redux/thunks/auth.thunks'
import { ROUTES } from '@/constants/routes'
import { loginSchema, type LoginFormValues } from '@/features/auth/login.schema'

export default function LoginForm() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
  })

  const onSubmit = async (values: LoginFormValues) => {
    const result = await dispatch(login(values))
    if (login.fulfilled.match(result)) {
      navigate(ROUTES.DASHBOARD, { replace: true })
    }
    // Ошибка — toast выводит axios-interceptor (ТЗ §18.2).
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full space-y-5"
      noValidate
    >
      <div className="space-y-2">
        <Label htmlFor="userName">{t('auth.username')}</Label>
        <Input
          id="userName"
          type="text"
          autoComplete="username"
          placeholder="admin"
          aria-invalid={!!errors.userName}
          {...register('userName')}
        />
        {errors.userName && (
          <p className="text-sm text-destructive">{errors.userName.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">{t('auth.password')}</Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="••••••"
            aria-invalid={!!errors.password}
            {...register('password')}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute inset-y-0 right-3 flex items-center text-muted-foreground"
            aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={!isValid || isSubmitting}
      >
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        {t('auth.login')}
      </Button>

      <Link
        to={ROUTES.FORGOT_PASSWORD}
        className="block text-center text-sm text-muted-foreground hover:text-foreground"
      >
        {t('auth.forgotPassword')}
      </Link>

      <p className="text-center text-sm text-muted-foreground">
        {t('auth.noAccount')}{' '}
        <Link
          to={ROUTES.REGISTER}
          className="font-medium text-foreground hover:underline"
        >
          {t('auth.signUp')}
        </Link>
      </p>
    </form>
  )
}
