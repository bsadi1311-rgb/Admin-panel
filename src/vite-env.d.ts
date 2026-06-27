/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_IMAGE_URL: string
  readonly VITE_APP_NAME: string
  /** 'true' — пускать в панель только роль Admin (ТЗ §5.3). Иначе — любого аутентифицированного. */
  readonly VITE_REQUIRE_ADMIN?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
