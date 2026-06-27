import { useState } from 'react'
import { Pencil, Trash2, X, Check } from 'lucide-react'
import { toast } from 'react-toastify'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import Spinner from '@/components/loaders/Spinner'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import { colorApi } from '@/api/color.api'
import { colorNameToHex } from './colorHex'
import type { ColorItem } from '@/types/catalog'

interface ColorManagerDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  colors: ColorItem[]
  /** Вызывается после успешной мутации — родитель перезапрашивает список. */
  onChanged: () => void | Promise<void>
}

/** Управление цветами (создание/переименование/удаление) из формы товара (ТЗ §7.7). */
export default function ColorManagerDialog({
  open,
  onOpenChange,
  colors,
  onChanged,
}: ColorManagerDialogProps) {
  const [name, setName] = useState('')
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [deleting, setDeleting] = useState(false)

  const reset = () => {
    setName('')
    setEditId(null)
  }

  const handleSave = async () => {
    const value = name.trim()
    if (!value) return
    setSaving(true)
    try {
      if (editId !== null) {
        await colorApi.updateColor(editId, value)
        toast.success('Color updated')
      } else {
        await colorApi.addColor(value)
        toast.success('Color created')
      }
      await onChanged()
      reset()
    } catch {
      toast.error(editId !== null ? 'Failed to update color' : 'Failed to create color')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (deleteId === null) return
    setDeleting(true)
    try {
      await colorApi.deleteColor(deleteId)
      toast.success('Color deleted')
      await onChanged()
      if (editId === deleteId) reset()
      setDeleteId(null)
    } catch {
      toast.error('Failed to delete color')
    } finally {
      setDeleting(false)
    }
  }

  const startEdit = (color: ColorItem) => {
    setEditId(color.id)
    setName(color.colorName)
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Manage colours</DialogTitle>
          </DialogHeader>

          {/* Add / edit row */}
          <div className="space-y-1.5 py-1">
            <Label htmlFor="colorName">
              {editId !== null ? 'Rename colour' : 'New colour name'}
            </Label>
            <div className="flex gap-2">
              <Input
                id="colorName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Midnight Blue"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    void handleSave()
                  }
                }}
              />
              <Button
                type="button"
                onClick={() => void handleSave()}
                disabled={saving || !name.trim()}
              >
                {saving ? <Spinner className="mr-2" /> : <Check className="mr-2 size-4" />}
                {editId !== null ? 'Save' : 'Add'}
              </Button>
              {editId !== null && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={reset}
                  aria-label="Cancel edit"
                >
                  <X className="size-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Existing colours */}
          <div className="max-h-64 space-y-1 overflow-y-auto">
            {colors.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No colours yet. Add the first one above.
              </p>
            ) : (
              colors.map((color) => (
                <div
                  key={color.id}
                  className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-muted/50"
                >
                  <span
                    className="size-5 shrink-0 rounded-full border border-border"
                    style={{ backgroundColor: colorNameToHex(color.colorName) }}
                  />
                  <span className="flex-1 truncate text-sm">{color.colorName}</span>
                  <button
                    type="button"
                    onClick={() => startEdit(color)}
                    aria-label={`Edit ${color.colorName}`}
                    className="flex size-7 items-center justify-center rounded-md text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40"
                  >
                    <Pencil className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteId(color.id)}
                    aria-label={`Delete ${color.colorName}`}
                    className="flex size-7 items-center justify-center rounded-md text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(o) => {
          if (!o) setDeleteId(null)
        }}
        title="Delete colour?"
        description="Products using this colour may be affected. This cannot be undone."
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={() => void handleDelete()}
      />
    </>
  )
}
