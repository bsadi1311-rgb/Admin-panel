/**
 * Централизованный доступ к переменным окружения (ТЗ §17).
 * Никакого прямого обращения к import.meta.env вне этого файла.
 */
export const ENV = {
  API_URL: import.meta.env.VITE_API_URL,
  IMAGE_URL: import.meta.env.VITE_IMAGE_URL,
  APP_NAME: import.meta.env.VITE_APP_NAME,
  /**
   * Требовать роль Admin для входа в панель (ТЗ §5.3).
   * По умолчанию false: живой API выдаёт роль "User" при саморегистрации,
   * и иначе зарегистрированный пользователь не смог бы войти.
   */
  REQUIRE_ADMIN: import.meta.env.VITE_REQUIRE_ADMIN === 'true',
} as const
