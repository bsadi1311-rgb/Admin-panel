import { useState, useEffect } from 'react'
import { Pencil, Trash2, ShoppingBag } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import DataTable, { type Column } from '@/components/common/DataTable'
import Empty from '@/components/common/Empty'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import Spinner from '@/components/loaders/Spinner'
import OtherTabs from '@/components/layout/OtherTabs'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import {
  fetchBrands,
  addBrand,
  updateBrand,
  deleteBrand,
} from '@/redux/thunks/brand.thunks'
import { resetBrandMutate } from '@/redux/slices/brandSlice'
import { RequestStatus } from '@/constants/enums'
import type { BrandItem } from '@/types/catalog'

interface EditState {
  id: number
  name: string
}

export default function BrandsPage() {
  const dispatch = useAppDispatch()
  const { items, status, mutateStatus } = useAppSelector((s) => s.brands)

  // Right-panel state: null = "Add new", EditState = "Edit"
  const [editState, setEditState] = useState<EditState | null>(null)
  const [panelName, setPanelName] = useState('')
  const [deleteId, setDeleteId] = useState<number | null>(null)

  useEffect(() => {
    dispatch(fetchBrands())
  }, [dispatch])

  const isLoading = status === RequestStatus.Loading || status === RequestStatus.Idle
  const isSaving = mutateStatus === RequestStatus.Loading

  const handleSave = async () => {
    const name = panelName.trim()
    if (!name) return

    if (editState) {
      const result = await dispatch(updateBrand({ id: editState.id, name }))
      if (updateBrand.fulfilled.match(result)) {
        toast.success('Brand updated')
        dispatch(resetBrandMutate())
        setEditState(null)
        setPanelName('')
      } else {
        toast.error(String(result.payload ?? 'Failed to update brand'))
        dispatch(resetBrandMutate())
      }
    } else {
      const result = await dispatch(addBrand(name))
      if (addBrand.fulfilled.match(result)) {
        toast.success('Brand created')
        dispatch(resetBrandMutate())
        setPanelName('')
      } else {
        toast.error(String(result.payload ?? 'Failed to create brand'))
        dispatch(resetBrandMutate())
      }
    }
  }

  const handleDelete = async () => {
    if (deleteId === null) return
    const result = await dispatch(deleteBrand(deleteId))
    if (deleteBrand.fulfilled.match(result)) {
      toast.success('Brand deleted')
      dispatch(resetBrandMutate())
      setDeleteId(null)
      if (editState?.id === deleteId) {
        setEditState(null)
        setPanelName('')
      }
    } else {
      toast.error(String(result.payload ?? 'Failed to delete brand'))
      dispatch(resetBrandMutate())
    }
  }

  const startEdit = (brand: BrandItem) => {
    setEditState({ id: brand.id, name: brand.brandName })
    setPanelName(brand.brandName)
  }

  const cancelEdit = () => {
    setEditState(null)
    setPanelName('')
  }

  const columns: Column<BrandItem>[] = [
    {
      key: 'name',
      header: 'Brand',
      render: (b) => <span className="font-medium">{b.brandName}</span>,
    },
    {
      key: 'action',
      header: 'Action',
      className: 'w-24',
      render: (b) => (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => startEdit(b)}
            aria-label="Edit brand"
            className="flex size-8 items-center justify-center rounded-lg text-blue-500 transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/40"
          >
            <Pencil className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteId(b.id)}
            aria-label="Delete brand"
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
        {/* Left: brands table */}
        <div className="lg:col-span-2">
          <DataTable
            columns={columns}
            data={items}
            rowKey={(b) => b.id}
            loading={isLoading}
            skeletonRows={8}
            empty={
              <Empty
                icon={ShoppingBag}
                title="No brands yet"
                description="Add your first brand using the form on the right."
              />
            }
          />
        </div>

        {/* Right: add / edit panel */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="mb-4 font-semibold">
            {editState ? 'Edit brand' : 'Add new brand'}
          </h2>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="brandName">Brand name</Label>
              <Input
                id="brandName"
                value={panelName}
                onChange={(e) => setPanelName(e.target.value)}
                placeholder="e.g. Apple"
                onKeyDown={(e) => { if (e.key === 'Enter') void handleSave() }}
              />
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                className="flex-1"
                onClick={() => void handleSave()}
                disabled={isSaving || !panelName.trim()}
              >
                {isSaving && <Spinner className="mr-2" />}
                {editState ? 'Save' : 'Create'}
              </Button>
              {editState && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={cancelEdit}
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
        title="Delete brand?"
        description="This action cannot be undone."
        confirmLabel="Delete"
        loading={mutateStatus === RequestStatus.Loading}
        onConfirm={() => void handleDelete()}
      />
    </div>
  )
}
