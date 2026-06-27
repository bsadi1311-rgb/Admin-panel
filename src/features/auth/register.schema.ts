import { z } from 'zod'

/** Валидация формы регистрации (ТЗ §9.1, Swagger RegisterDto). Тексты — временные, i18n в Этапе 16. */
export const registerSchema = z
  .object({
    userName: z.string().min(1, 'Введите имя пользователя'),
    phoneNumber: z
      .string()
      .min(1, 'Введите номер телефона')
      .regex(/^[+\d][\d\s()-]{6,}$/, 'Некорректный номер телефона'),
    email: z.string().min(1, 'Введите email').email('Некорректный email'),
    password: z.string().min(6, 'Минимум 6 символов'),
    confirmPassword: z.string().min(1, 'Повторите пароль'),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
  })

export type RegisterFormValues = z.infer<typeof registerSchema>
