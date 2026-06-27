import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ColorOption {
  id: string | number
  label: string
  hex: string
}

interface ColorPickerProps {
  options: ColorOption[]
  value: string | number | null
  onChange: (id: string | number) => void
}

/** Радио-выбор цвета кружками (ТЗ §7.7, §8 ColorPicker). */
export default function ColorPicker({
  options,
  value,
  onChange,
}: ColorPickerProps) {
  return (
    <div className="flex flex-wrap gap-3" role="radiogroup">
      {options.map((color) => {
        const selected = color.id === value
        return (
          <button
            key={color.id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={color.label}
            title={color.label}
            onClick={() => onChange(color.id)}
            style={{ backgroundColor: color.hex }}
            className={cn(
              'flex size-8 items-center justify-center rounded-full ring-offset-2 ring-offset-background transition-shadow',
              selected && 'ring-2 ring-ring',
            )}
          >
            {selected && (
              <Check
                className="size-4 text-white drop-shadow"
                strokeWidth={3}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
