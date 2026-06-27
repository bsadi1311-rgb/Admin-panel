import type { AuthUser, JwtPayload } from '@/types/auth'

/** Возможные имена claim-ов в JWT от .NET-бэкенда. */
const CLAIM_KEYS = {
  role: [
    'role',
    'roles',
    'http://schemas.microsoft.com/ws/2008/06/identity/claims/role',
  ],
  email: [
    'email',
    'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress',
  ],
  name: [
    'name',
    'unique_name',
    'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name',
    'sub',
  ],
} as const

/** Декод base64url-сегмента payload без сторонних библиотек. */
function decodeBase64Url(segment: string): string {
  const base64 = segment.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    '=',
  )
  const binary = atob(padded)
  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

function pickClaim(payload: JwtPayload, keys: readonly string[]): string {
  for (const key of keys) {
    const value = payload[key]
    if (typeof value === 'string' && value.length > 0) return value
    if (Array.isArray(value) && typeof value[0] === 'string') return value[0]
  }
  return ''
}

/** Парсит payload JWT. Возвращает null при невалидном токене. */
export function parseToken(token: string): JwtPayload | null {
  try {
    const payloadSegment = token.split('.')[1]
    if (!payloadSegment) return null
    return JSON.parse(decodeBase64Url(payloadSegment)) as JwtPayload
  } catch {
    return null
  }
}

/** Извлекает нормализованного пользователя из токена (ТЗ §4.4). */
export function decodeToken(token: string): AuthUser | null {
  const payload = parseToken(token)
  if (!payload || typeof payload.exp !== 'number') return null

  return {
    name: pickClaim(payload, CLAIM_KEYS.name),
    email: pickClaim(payload, CLAIM_KEYS.email),
    role: pickClaim(payload, CLAIM_KEYS.role),
    exp: payload.exp,
  }
}

/** true, если токен валиден и срок (exp) ещё не истёк. */
export function isTokenValid(token: string): boolean {
  const payload = parseToken(token)
  if (!payload || typeof payload.exp !== 'number') return false
  // exp в секундах — сравниваем с текущим временем.
  return payload.exp * 1000 > Date.now()
}
