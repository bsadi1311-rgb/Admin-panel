import { useRef, useState, type DragEvent } from 'react'
import { UploadCloud, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface UploadedFile {
  id: string
  name: string
  url: string
}

interface FileUploaderProps {
  onFilesSelected: (files: File[]) => void
  /** Уже загруженные/выбранные файлы для отображения в таблице. */
  files?: UploadedFile[]
  onRemove?: (id: string) => void
  accept?: string
  multiple?: boolean
  hint?: string
}

/** Drag & Drop загрузка файлов + список превью (ТЗ §7.7, §8 FileUploader). */
export default function FileUploader({
  onFilesSelected,
  files = [],
  onRemove,
  accept = 'image/svg+xml,image/jpeg,image/png,image/gif',
  multiple = true,
  hint = 'SVG, JPG, PNG, or GIF (max 900×400)',
}: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  const handleFiles = (list: FileList | null) => {
    if (!list || list.length === 0) return
    onFilesSelected(Array.from(list))
  }

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  return (
    <div className="space-y-3">
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border px-6 py-8 text-center transition-colors',
          dragging && 'border-primary bg-muted/40',
        )}
      >
        <UploadCloud className="size-7 text-muted-foreground" />
        <p className="text-sm font-medium">Click to upload or drag and drop</p>
        <p className="text-xs text-muted-foreground">{hint}</p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          hidden
          onChange={(e) => {
            handleFiles(e.target.files)
            e.target.value = ''
          }}
        />
      </div>

      {files.length > 0 && (
        <ul className="divide-y divide-border rounded-xl border border-border">
          {files.map((file) => (
            <li key={file.id} className="flex items-center gap-3 p-2.5">
              <img
                src={file.url}
                alt={file.name}
                loading="lazy"
                className="size-10 shrink-0 rounded object-cover"
              />
              <span className="flex-1 truncate text-sm">{file.name}</span>
              {onRemove && (
                <button
                  type="button"
                  onClick={() => onRemove(file.id)}
                  aria-label="Удалить файл"
                  className="text-destructive hover:opacity-70"
                >
                  <Trash2 className="size-4" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
