import { ENV } from '@/config/env'

/**
 * Полный URL картинки из имени файла, которое отдаёт API (например `abc.jpg`).
 * База — VITE_IMAGE_URL (`https://store-api.softclub.tj/images`). Корректно
 * проставляет единственный слеш между базой и файлом.
 */
export function resolveImageUrl(file?: string | null): string {
  if (!file) return ''
  if (file.startsWith('http')) return file
  const base = (ENV.IMAGE_URL ?? '').replace(/\/+$/, '')
  const name = file.replace(/^\/+/, '')
  return `${base}/${name}`
}
