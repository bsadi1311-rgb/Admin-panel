import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { PackageCheck, Plus, Pencil, Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import DataTable, { type Column } from '@/components/common/DataTable'
import Pagination from '@/components/common/Pagination'
import Empty from '@/components/common/Empty'
import SearchInput from '@/components/common/SearchInput'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { fetchProducts, deleteProduct } from '@/redux/thunks/product.thunks'
import { resetDeleteStatus } from '@/redux/slices/productSlice'
import { useDebounce } from '@/hooks/useDebounce'
import { ROUTES, buildRoute } from '@/constants/routes'
import { RequestStatus } from '@/constants/enums'
import { resolveImageUrl } from '@/utils/imageUrl'
import type { ProductListItem } from '@/types/product'

const PAGE_SIZE = 10

export default function ProductsPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { t } = useTranslation()

  const { items, totalRecord, totalPage, pageNumber, status, deleteStatus } =
    useAppSelector((state) => state.products)

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const debouncedSearch = useDebounce(search, 300)

  useEffect(() => {
    dispatch(
      fetchProducts({
        ProductName: debouncedSearch || undefined,
        PageNumber: page,
        PageSize: PAGE_SIZE,
      }),
    )
  }, [dispatch, debouncedSearch, page])

  // Reset page to 1 on new search — done in event handler, not effect.
  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const handleDelete = async () => {
    if (deleteId === null) return
    const result = await dispatch(deleteProduct(deleteId))
    if (deleteProduct.fulfilled.match(result)) {
      toast.success('Product deleted successfully')
      dispatch(resetDeleteStatus())
      setDeleteId(null)
    }
  }

  const columns: Column<ProductListItem>[] = [
    {
      key: 'product',
      header: 'Product',
      render: (p) => {
        const src = p.image
          ? resolveImageUrl(p.image)
          : `https://placehold.co/40x40?text=${encodeURIComponent(p.productName.charAt(0))}`
        return (
          <div className="flex items-center gap-3">
            <img
              src={src}
              alt={p.productName}
              loading="lazy"
              className="size-10 shrink-0 rounded-lg object-cover"
            />
            <span className="font-medium">{p.productName}</span>
          </div>
        )
      },
    },
    {
      key: 'inventory',
      header: 'Inventory',
      render: (p) =>
        p.quantity > 0 ? (
          <span className="text-sm text-foreground">{p.quantity} in stock</span>
        ) : (
          <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
            Out of Stock
          </span>
        ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (p) => (
        <span className="text-sm text-muted-foreground">{p.categoryName}</span>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      render: (p) => (
        <span className="font-medium">${p.price.toFixed(2)}</span>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      render: (p) => (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              navigate(buildRoute.productEdit(p.id))
            }}
            aria-label="Edit product"
            className="flex size-8 items-center justify-center rounded-lg text-blue-500 transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/40"
          >
            <Pencil className="size-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setDeleteId(p.id)
            }}
            aria-label="Delete product"
            className="flex size-8 items-center justify-center rounded-lg text-destructive transition-colors hover:bg-destructive/10"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      ),
    },
  ]

  const isLoading =
    status === RequestStatus.Loading || status === RequestStatus.Idle
  const showBigEmpty =
    status === RequestStatus.Succeeded && items.length === 0 && !debouncedSearch

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t('products.title')}</h1>
        <Button onClick={() => navigate(ROUTES.PRODUCT_NEW)}>
          <Plus className="mr-2 size-4" />
          {t('products.addProduct')}
        </Button>
      </div>

      {showBigEmpty ? (
        <Empty
          icon={PackageCheck}
          title={t('products.emptyTitle')}
          description={t('products.emptyDescription')}
          action={
            <Button onClick={() => navigate(ROUTES.PRODUCT_NEW)}>
              <Plus className="mr-2 size-4" />
              {t('products.addProduct')}
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          <SearchInput
            value={search}
            onChange={handleSearchChange}
            placeholder={t('products.searchPlaceholder')}
            className="max-w-sm"
          />

          <DataTable
            columns={columns}
            data={items}
            rowKey={(p) => p.id}
            loading={isLoading}
            skeletonRows={PAGE_SIZE}
            empty={
              <Empty
                icon={PackageCheck}
                title={t('common.noResults')}
                description=""
              />
            }
          />

          <Pagination
            page={pageNumber}
            totalPages={totalPage}
            onChange={setPage}
            totalRecord={totalRecord}
          />
        </div>
      )}

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteId(null)
        }}
        title="Delete product?"
        description="This action cannot be undone. The product will be permanently removed."
        confirmLabel="Delete"
        loading={deleteStatus === RequestStatus.Loading}
        onConfirm={handleDelete}
      />
    </div>
  )
}
