import { z } from 'zod'

/**
 * Валидация формы логина (ТЗ §7.1). Тексты ошибок — временные, i18n в Этапе 16.
 * Поле — userName (а не email): живой API /Account/login аутентифицирует строго
 * по userName, вход по email возвращает 400.
 */
export const loginSchema = z.object({
  userName: z.string().min(1, 'Введите имя пользователя'),
  password: z.string().min(6, 'Минимум 6 символов'),
})

export type LoginFormValues = z.infer<typeof loginSchema>
