/**
 * API не хранит hex цвета — только ColorName. Для отображения кружка
 * резолвим hex из имени: известные CSS-имена напрямую, остальное — детерминированный
 * оттенок из хеша строки. Чисто косметика (ТЗ §7.7 ColorPicker).
 */
const NAMED: Record<string, string> = {
  black: '#1f2937',
  white: '#f3f4f6',
  red: '#ef4444',
  green: '#22c55e',
  blue: '#3b82f6',
  yellow: '#eab308',
  orange: '#f97316',
  purple: '#a855f7',
  pink: '#ec4899',
  gray: '#9ca3af',
  grey: '#9ca3af',
  silver: '#cbd5e1',
  gold: '#d4af37',
  brown: '#92400e',
  navy: '#1e3a8a',
  beige: '#e8d8b0',
}

export function colorNameToHex(name: string): string {
  const key = name.trim().toLowerCase()
  if (NAMED[key]) return NAMED[key]

  let hash = 0
  for (let i = 0; i < key.length; i++) {
    hash = key.charCodeAt(i) + ((hash << 5) - hash)
  }
  const hue = Math.abs(hash) % 360
  return `hsl(${hue}, 65%, 55%)`
}
