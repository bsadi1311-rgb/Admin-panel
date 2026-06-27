import { useState, useEffect, useMemo, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Pencil, Tag } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import OtherTabs from '@/components/layout/OtherTabs'
import SearchInput from '@/components/common/SearchInput'
import Pagination from '@/components/common/Pagination'
import Empty from '@/components/common/Empty'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import Spinner from '@/components/loaders/Spinner'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import {
  fetchCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from '@/redux/thunks/category.thunks'
import { resetCategoryMutate } from '@/redux/slices/categorySlice'
import { RequestStatus } from '@/constants/enums'
import { ENV } from '@/config/env'
import type { CategoryItem } from '@/types/catalog'

const PAGE_SIZE = 15

function categoryImageUrl(path: string): string {
  if (!path) return ''
  return path.startsWith('http') ? path : `${ENV.IMAGE_URL ?? ''}${path}`
}

interface CategoryModal {
  open: boolean
  target: CategoryItem | null
}

export default function CategoriesPage() {
  const dispatch = useAppDispatch()
  const { t } = useTranslation()
  const { items, status, mutateStatus } = useAppSelector((s) => s.categories)

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  // Modal state
  const [modal, setModal] = useState<CategoryModal>({ open: false, target: null })
  const [modalName, setModalName] = useState('')
  const [modalFile, setModalFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Delete confirm
  const [deleteId, setDeleteId] = useState<number | null>(null)

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  const filtered = useMemo(
    () =>
      items.filter((c) =>
        c.categoryName.toLowerCase().includes(search.toLowerCase()),
      ),
    [items, search],
  )

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const displayed = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const openAddModal = () => {
    setModal({ open: true, target: null })
    setModalName('')
    setModalFile(null)
    setPreviewUrl(null)
  }

  const openEditModal = (cat: CategoryItem) => {
    setModal({ open: true, target: cat })
    setModalName(cat.categoryName)
    setModalFile(null)
    setPreviewUrl(cat.categoryImage ? categoryImageUrl(cat.categoryImage) : null)
  }

  const closeModal = () => {
    setModal({ open: false, target: null })
    setModalName('')
    setModalFile(null)
    setPreviewUrl(null)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setModalFile(file)
    setPreviewUrl(URL.createObjectURL(file))
    e.target.value = ''
  }

  const handleSave = async () => {
    const name = modalName.trim()
    if (!name) return

    if (modal.target) {
      // Edit
      if (!modalFile && !modal.target.categoryImage) return
      const result = await dispatch(
        updateCategory({ id: modal.target.id, name, image: modalFile ?? undefined }),
      )
      if (updateCategory.fulfilled.match(result)) {
        toast.success('Category updated')
        dispatch(resetCategoryMutate())
        closeModal()
      } else {
        toast.error(String(result.payload ?? 'Failed to update category'))
        dispatch(resetCategoryMutate())
      }
    } else {
      // Add — image is required for new category
      if (!modalFile) {
        toast.error('Please select an image')
        return
      }
      const result = await dispatch(addCategory({ name, image: modalFile }))
      if (addCategory.fulfilled.match(result)) {
        toast.success('Category created')
        dispatch(resetCategoryMutate())
        closeModal()
      } else {
        toast.error(String(result.payload ?? 'Failed to create category'))
        dispatch(resetCategoryMutate())
      }
    }
  }

  const handleDelete = async () => {
    if (deleteId === null) return
    const result = await dispatch(deleteCategory(deleteId))
    if (deleteCategory.fulfilled.match(result)) {
      toast.success('Category deleted')
      dispatch(resetCategoryMutate())
      setDeleteId(null)
      closeModal()
    } else {
      toast.error(String(result.payload ?? 'Failed to delete category'))
      dispatch(resetCategoryMutate())
    }
  }

  const isSaving = mutateStatus === RequestStatus.Loading
  const isLoading = status === RequestStatus.Loading || status === RequestStatus.Idle

  return (
    <div className="space-y-6">
      <OtherTabs />

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={openAddModal}>
          <Plus className="mr-2 size-4" />
          {t('categories.addNew')}
        </Button>
        <SearchInput
          value={search}
          onChange={handleSearchChange}
          placeholder={t('categories.searchPlaceholder')}
          className="max-w-xs"
        />
        {!isLoading && (
          <span className="ml-auto text-sm text-muted-foreground">
            {filtered.length} {t('common.results')}
          </span>
        )}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-xl border border-border bg-muted"
            />
          ))}
        </div>
      ) : displayed.length === 0 ? (
        <Empty
          icon={Tag}
          title={search ? t('categories.noneFound') : t('categories.noneTitle')}
          description=""
          action={
            !search && (
              <Button onClick={openAddModal}>
                <Plus className="mr-2 size-4" />
                {t('categories.addCategory')}
              </Button>
            )
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {displayed.map((cat) => (
            <div
              key={cat.id}
              className="relative rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-sm"
            >
              <button
                type="button"
                onClick={() => openEditModal(cat)}
                aria-label={`Edit ${cat.categoryName}`}
                className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-md text-blue-500 transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/40"
              >
                <Pencil className="size-3.5" />
              </button>

              <div className="flex flex-col items-center gap-2 pt-2">
                {cat.categoryImage ? (
                  <img
                    src={categoryImageUrl(cat.categoryImage)}
                    alt={cat.categoryName}
                    loading="lazy"
                    className="size-14 rounded-lg object-cover"
                  />
                ) : (
                  <div className="flex size-14 items-center justify-center rounded-lg bg-muted">
                    <Tag className="size-7 text-muted-foreground" />
                  </div>
                )}
                <span className="line-clamp-2 text-center text-sm font-medium">
                  {cat.categoryName}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={setPage}
          totalRecord={filtered.length}
        />
      )}

      {/* Add / Edit modal */}
      <Dialog open={modal.open} onOpenChange={(open) => { if (!open) closeModal() }}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>
              {modal.target
                ? t('categories.editCategory')
                : t('categories.addNewCategory')}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-1">
            <div className="space-y-1.5">
              <Label htmlFor="catName">{t('categories.categoryName')}</Label>
              <Input
                id="catName"
                value={modalName}
                onChange={(e) => setModalName(e.target.value)}
                placeholder="e.g. Phones"
                onKeyDown={(e) => { if (e.key === 'Enter') void handleSave() }}
              />
            </div>

            <div className="space-y-2">
              <Label>{t('categories.categoryImage')}</Label>
              {previewUrl && (
                <img
                  src={previewUrl}
                  alt="preview"
                  className="size-16 rounded-lg object-cover"
                />
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                {previewUrl
                  ? t('categories.changeImage')
                  : t('categories.selectImage')}
              </Button>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            {modal.target && (
              <Button
                type="button"
                variant="destructive"
                onClick={() => setDeleteId(modal.target!.id)}
                disabled={isSaving}
                className="mr-auto"
              >
                {t('common.delete')}
              </Button>
            )}
            <Button type="button" variant="outline" onClick={closeModal}>
              {t('common.cancel')}
            </Button>
            <Button
              type="button"
              onClick={() => void handleSave()}
              disabled={isSaving || !modalName.trim() || (!modal.target && !modalFile)}
            >
              {isSaving && <Spinner className="mr-2" />}
              {modal.target ? t('common.save') : t('common.create')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => { if (!open) setDeleteId(null) }}
        title={t('categories.deleteTitle')}
        description={t('categories.deleteDescription')}
        confirmLabel={t('common.delete')}
        loading={mutateStatus === RequestStatus.Loading}
        onConfirm={() => void handleDelete()}
      />
    </div>
  )
}
