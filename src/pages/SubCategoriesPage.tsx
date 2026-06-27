import { useState, useEffect, useMemo } from 'react'
import { Pencil, Trash2, LayoutGrid } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import DataTable, { type Column } from '@/components/common/DataTable'
import Empty from '@/components/common/Empty'
import SearchInput from '@/components/common/SearchInput'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import Spinner from '@/components/loaders/Spinner'
import OtherTabs from '@/components/layout/OtherTabs'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { fetchCategories } from '@/redux/thunks/category.thunks'
import {
  fetchSubCategories,
  addSubCategory,
  updateSubCategory,
  deleteSubCategory,
} from '@/redux/thunks/subcategory.thunks'
import { resetSubCategoryMutate } from '@/redux/slices/subCategorySlice'
import { RequestStatus } from '@/constants/enums'
import type { SubCategoryItem } from '@/types/catalog'

interface EditState {
  id: number
  name: string
  categoryId: number
}

export default function SubCategoriesPage() {
  const dispatch = useAppDispatch()
  const { items, status, mutateStatus } = useAppSelector((s) => s.subcategories)
  const categories = useAppSelector((s) => s.categories.items)

  const [search, setSearch] = useState('')
  const [editState, setEditState] = useState<EditState | null>(null)
  const [panelName, setPanelName] = useState('')
  const [panelCategoryId, setPanelCategoryId] = useState<number | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  useEffect(() => {
    dispatch(fetchSubCategories())
    dispatch(fetchCategories())
  }, [dispatch])

  const isLoading = status === RequestStatus.Loading || status === RequestStatus.Idle
  const isSaving = mutateStatus === RequestStatus.Loading

  // Map categoryId → name for the table (API may not return categoryName)
  const categoryNameById = useMemo(() => {
    const map = new Map<number, string>()
    categories.forEach((c) => map.set(c.id, c.categoryName))
    return map
  }, [categories])

  const filtered = useMemo(
    () =>
      items.filter((s) =>
        s.subCategoryName.toLowerCase().includes(search.toLowerCase()),
      ),
    [items, search],
  )

  const resetPanel = () => {
    setEditState(null)
    setPanelName('')
    setPanelCategoryId(null)
  }

  const handleSave = async () => {
    const name = panelName.trim()
    if (!name || panelCategoryId === null) return

    if (editState) {
      const result = await dispatch(
        updateSubCategory({ id: editState.id, categoryId: panelCategoryId, name }),
      )
      if (updateSubCategory.fulfilled.match(result)) {
        toast.success('Sub-category updated')
        dispatch(resetSubCategoryMutate())
        resetPanel()
      } else {
        toast.error(String(result.payload ?? 'Failed to update sub-category'))
        dispatch(resetSubCategoryMutate())
      }
    } else {
      const result = await dispatch(
        addSubCategory({ categoryId: panelCategoryId, name }),
      )
      if (addSubCategory.fulfilled.match(result)) {
        toast.success('Sub-category created')
        dispatch(resetSubCategoryMutate())
        resetPanel()
      } else {
        toast.error(String(result.payload ?? 'Failed to create sub-category'))
        dispatch(resetSubCategoryMutate())
      }
    }
  }

  const handleDelete = async () => {
    if (deleteId === null) return
    const result = await dispatch(deleteSubCategory(deleteId))
    if (deleteSubCategory.fulfilled.match(result)) {
      toast.success('Sub-category deleted')
      dispatch(resetSubCategoryMutate())
      if (editState?.id === deleteId) resetPanel()
      setDeleteId(null)
    } else {
      toast.error(String(result.payload ?? 'Failed to delete sub-category'))
      dispatch(resetSubCategoryMutate())
    }
  }

  const startEdit = (sub: SubCategoryItem) => {
    setEditState({
      id: sub.id,
      name: sub.subCategoryName,
      categoryId: sub.categoryId ?? 0,
    })
    setPanelName(sub.subCategoryName)
    setPanelCategoryId(sub.categoryId ?? null)
  }

  const columns: Column<SubCategoryItem>[] = [
    {
      key: 'name',
      header: 'Sub-Category',
      render: (s) => <span className="font-medium">{s.subCategoryName}</span>,
    },
    {
      key: 'category',
      header: 'Parent category',
      render: (s) => (
        <span className="text-sm text-muted-foreground">
          {s.categoryName ??
            (s.categoryId ? categoryNameById.get(s.categoryId) : null) ??
            '—'}
        </span>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      className: 'w-24',
      render: (s) => (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => startEdit(s)}
            aria-label="Edit sub-category"
            className="flex size-8 items-center justify-center rounded-lg text-blue-500 transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/40"
          >
            <Pencil className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteId(s.id)}
            aria-label="Delete sub-category"
            className="flex size-8 items-center justify-center rounded-lg text-destructive transition-colors hover:bg-destructive/10"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <OtherTabs />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: table + search */}
        <div className="space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search sub-categories..."
              className="max-w-xs"
            />
            {!isLoading && (
              <span className="text-sm text-muted-foreground">
                {filtered.length} Results
              </span>
            )}
          </div>

          <DataTable
            columns={columns}
            data={filtered}
            rowKey={(s) => s.id}
            loading={isLoading}
            skeletonRows={8}
            empty={
              <Empty
                icon={LayoutGrid}
                title={search ? 'No sub-categories found' : 'No sub-categories yet'}
                description={
                  search
                    ? 'Try a different search term.'
                    : 'Add your first sub-category using the form on the right.'
                }
              />
            }
          />
        </div>

        {/* Right: add / edit panel */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="mb-4 font-semibold">
            {editState ? 'Edit sub-category' : 'Add new sub-category'}
          </h2>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label>Parent category</Label>
              <Select
                value={panelCategoryId !== null ? String(panelCategoryId) : ''}
                onValueChange={(v) => setPanelCategoryId(Number(v))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={String(c.id)}>
                      {c.categoryName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="subName">Sub-category name</Label>
              <Input
                id="subName"
                value={panelName}
                onChange={(e) => setPanelName(e.target.value)}
                placeholder="e.g. Smartphones"
                onKeyDown={(e) => { if (e.key === 'Enter') void handleSave() }}
              />
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                className="flex-1"
                onClick={() => void handleSave()}
                disabled={isSaving || !panelName.trim() || panelCategoryId === null}
              >
                {isSaving && <Spinner className="mr-2" />}
                {editState ? 'Save' : 'Create'}
              </Button>
              {editState && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetPanel}
                  disabled={isSaving}
                >
                  Cancel
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => { if (!open) setDeleteId(null) }}
        title="Delete sub-category?"
        description="This action cannot be undone."
        confirmLabel="Delete"
        loading={mutateStatus === RequestStatus.Loading}
        onConfirm={() => void handleDelete()}
      />
    </div>
  )
}
