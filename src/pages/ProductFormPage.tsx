import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useForm, Controller, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, X, ChevronLeft } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import RichTextEditor from '@/components/common/RichTextEditor'
import ColorPicker, { type ColorOption } from '@/components/common/ColorPicker'
import TagInput from '@/components/common/TagInput'
import FileUploader, { type UploadedFile } from '@/components/common/FileUploader'
import Spinner from '@/components/loaders/Spinner'
import {
  productFormSchema,
  type ProductFormValues,
} from '@/features/products/product-form.schema'
import ColorManagerDialog from '@/features/products/ColorManagerDialog'
import { colorNameToHex } from '@/features/products/colorHex'
import { productApi } from '@/api/product.api'
import { categoryApi } from '@/api/category.api'
import { brandApi } from '@/api/brand.api'
import { colorApi } from '@/api/color.api'
import { ROUTES } from '@/constants/routes'
import { resolveImageUrl } from '@/utils/imageUrl'
import type { CategoryItem, SubCategoryItem, BrandItem, ColorItem } from '@/types/catalog'
import type { ProductDetail } from '@/types/product'

interface ProductOption {
  name: string
  values: string[]
}

export default function ProductFormPage() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const isEdit = Boolean(id)
  const productId = id ? Number(id) : null

  // Reference data
  const [categories, setCategories] = useState<CategoryItem[]>([])
  const [subCategories, setSubCategories] = useState<SubCategoryItem[]>([])
  const [brands, setBrands] = useState<BrandItem[]>([])
  const [colors, setColors] = useState<ColorItem[]>([])
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null)

  // Local-only state (no API endpoint for tags/options)
  const [tags, setTags] = useState<string[]>([])
  const [hasOptions, setHasOptions] = useState(false)
  const [options, setOptions] = useState<ProductOption[]>([{ name: '', values: [] }])

  // Image state
  const [existingImages, setExistingImages] = useState<UploadedFile[]>([])
  const [localFiles, setLocalFiles] = useState<File[]>([])

  // Colour management modal
  const [showColorModal, setShowColorModal] = useState(false)

  // Загруженная карточка (edit). Бренд/цвет приходят строками — id резолвим
  // по справочникам отдельным эффектом, когда они подгрузятся.
  const [productDetail, setProductDetail] = useState<ProductDetail | null>(null)

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      productName: '',
      code: '',
      description: '',
      subCategoryId: 0,
      brandId: 0,
      colorId: 0,
      price: 0,
      quantity: 0,
      hasDiscount: false,
    },
  })

  const hasDiscount = useWatch({ control, name: 'hasDiscount', defaultValue: false })

  // Load reference data on mount
  useEffect(() => {
    categoryApi.getCategories().then((res) => setCategories(res.data.data ?? []))
    categoryApi.getSubCategories().then((res) => setSubCategories(res.data.data ?? []))
    brandApi.getBrands({ PageSize: 200 }).then((res) => setBrands(res.data.data ?? []))
    colorApi.getColors({ PageSize: 200 }).then((res) => setColors(res.data.data ?? []))
  }, [])

  // Load product for edit mode
  useEffect(() => {
    if (!productId) return
    productApi.getProductById(productId).then((res) => {
      const p = res.data.data
      if (!p) return
      setProductDetail(p)
      reset({
        productName: p.productName,
        code: p.code,
        description: p.description,
        subCategoryId: p.subCategoryId,
        brandId: 0, // резолвится по имени в эффекте ниже
        colorId: 0,
        price: p.price,
        quantity: p.quantity,
        hasDiscount: p.hasDiscount,
        discountPrice: p.discountPrice || undefined,
        weight: p.weight ?? undefined,
        size: p.size ?? undefined,
      })
      setExistingImages(
        p.images.map((img) => ({
          id: String(img.id),
          name: img.images,
          url: resolveImageUrl(img.images),
        })),
      )
    })
  }, [productId, reset])

  // Резолв brandId/colorId по строковым brand/color, когда справочники загружены.
  useEffect(() => {
    if (!productDetail) return
    const brand = brands.find((b) => b.brandName === productDetail.brand)
    if (brand) setValue('brandId', brand.id, { shouldValidate: true })
    const color = colors.find((c) => c.colorName === productDetail.color)
    if (color) setValue('colorId', color.id, { shouldValidate: true })
  }, [productDetail, brands, colors, setValue])

  const filteredSubCategories =
    selectedCategoryId !== null
      ? subCategories.filter(
          (sc) => sc.categoryId === selectedCategoryId || sc.categoryId === undefined,
        )
      : subCategories

  const colorOptions: ColorOption[] = colors.map((c) => ({
    id: c.id,
    label: c.colorName,
    hex: c.colorHex ?? colorNameToHex(c.colorName),
  }))

  const refetchColors = async () => {
    const res = await colorApi.getColors({ PageSize: 200 })
    setColors(res.data.data ?? [])
  }

  const handleRemoveImage = (fileId: string) => {
    if (fileId.startsWith('new-')) {
      const idx = parseInt(fileId.replace('new-', ''), 10)
      setLocalFiles((prev) => prev.filter((_, i) => i !== idx))
    } else {
      productApi
        .deleteImage(Number(fileId))
        .then(() => setExistingImages((prev) => prev.filter((img) => img.id !== fileId)))
        .catch(() => toast.error('Failed to delete image'))
    }
  }

  const allImages: UploadedFile[] = [
    ...existingImages,
    ...localFiles.map((f, i) => ({
      id: `new-${i}`,
      name: f.name,
      url: URL.createObjectURL(f),
    })),
  ]

  const onSubmit = async (data: ProductFormValues) => {
    try {
      if (isEdit && productId) {
        await productApi.updateProduct({
          Id: productId,
          ProductName: data.productName,
          Code: data.code,
          Description: data.description,
          SubCategoryId: data.subCategoryId,
          BrandId: data.brandId,
          ColorId: data.colorId,
          Price: data.price,
          Quantity: data.quantity,
          HasDiscount: data.hasDiscount,
          DiscountPrice: data.discountPrice,
          Weight: data.weight,
          Size: data.size,
        })
        if (localFiles.length > 0) {
          const fd = new FormData()
          fd.append('ProductId', String(productId))
          localFiles.forEach((f) => fd.append('Files', f))
          await productApi.addImages(fd)
        }
        toast.success('Product updated successfully')
      } else {
        const fd = new FormData()
        fd.append('ProductName', data.productName)
        fd.append('Code', data.code)
        fd.append('Description', data.description)
        fd.append('SubCategoryId', String(data.subCategoryId))
        fd.append('BrandId', String(data.brandId))
        fd.append('ColorId', String(data.colorId))
        fd.append('Price', String(data.price))
        fd.append('Quantity', String(data.quantity))
        fd.append('HasDiscount', String(data.hasDiscount))
        if (data.discountPrice !== undefined)
          fd.append('DiscountPrice', String(data.discountPrice))
        if (data.weight) fd.append('Weight', data.weight)
        if (data.size) fd.append('Size', data.size)
        localFiles.forEach((f) => fd.append('Images', f))
        await productApi.addProduct(fd)
        toast.success('Product created successfully')
      }
      navigate(ROUTES.PRODUCTS)
    } catch {
      toast.error(isEdit ? 'Failed to update product' : 'Failed to create product')
    }
  }

  const updateOption = (index: number, patch: Partial<ProductOption>) => {
    setOptions((prev) => prev.map((o, i) => (i === index ? { ...o, ...patch } : o)))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 text-sm">
          <Link
            to={ROUTES.PRODUCTS}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="size-4" />
            Products
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="font-medium">{isEdit ? 'Edit product' : 'Add new'}</span>
        </div>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(ROUTES.PRODUCTS)}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="product-form"
            disabled={isSubmitting}
          >
            {isSubmitting && <Spinner className="mr-2" />}
            Save
          </Button>
        </div>
      </div>

      {/* Form */}
      <form
        id="product-form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {/* ─── Left column ─── */}
          <div className="space-y-6 lg:col-span-2">
            {/* Information card */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <h2 className="font-semibold">Information</h2>

              <div className="space-y-1.5">
                <Label htmlFor="productName">Product name</Label>
                <Input id="productName" {...register('productName')} />
                {errors.productName && (
                  <p className="text-xs text-destructive">{errors.productName.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="code">Code</Label>
                <Input id="code" {...register('code')} />
                {errors.code && (
                  <p className="text-xs text-destructive">{errors.code.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label>Description</Label>
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <RichTextEditor
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Product description"
                    />
                  )}
                />
                {errors.description && (
                  <p className="text-xs text-destructive">{errors.description.message}</p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Parent category filter (not submitted) */}
                <div className="space-y-1.5">
                  <Label>Category</Label>
                  <Select
                    value={selectedCategoryId !== null ? String(selectedCategoryId) : ''}
                    onValueChange={(v) => setSelectedCategoryId(Number(v))}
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

                {/* Sub-category — actual SubCategoryId submitted */}
                <div className="space-y-1.5">
                  <Label>Sub-Category</Label>
                  <Controller
                    name="subCategoryId"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value > 0 ? String(field.value) : ''}
                        onValueChange={(v) => field.onChange(Number(v))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select sub-category" />
                        </SelectTrigger>
                        <SelectContent>
                          {filteredSubCategories.map((sc) => (
                            <SelectItem key={sc.id} value={String(sc.id)}>
                              {sc.subCategoryName}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.subCategoryId && (
                    <p className="text-xs text-destructive">
                      {errors.subCategoryId.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Brand */}
              <div className="space-y-1.5">
                <Label>Brand</Label>
                <Controller
                  name="brandId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value > 0 ? String(field.value) : ''}
                      onValueChange={(v) => field.onChange(Number(v))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select brand" />
                      </SelectTrigger>
                      <SelectContent>
                        {brands.map((b) => (
                          <SelectItem key={b.id} value={String(b.id)}>
                            {b.brandName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.brandId && (
                  <p className="text-xs text-destructive">{errors.brandId.message}</p>
                )}
              </div>
            </div>

            {/* Price card */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <h2 className="font-semibold">Price</h2>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label htmlFor="price">Product price</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    min={0}
                    {...register('price')}
                  />
                  {errors.price && (
                    <p className="text-xs text-destructive">{errors.price.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="quantity">Count</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min={0}
                    {...register('quantity')}
                  />
                  {errors.quantity && (
                    <p className="text-xs text-destructive">{errors.quantity.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="weight">Weight</Label>
                  <Input id="weight" placeholder="e.g. 1.2 kg" {...register('weight')} />
                </div>
              </div>

              {/* Discount toggle */}
              <div className="flex items-center gap-3">
                <Controller
                  name="hasDiscount"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      id="hasDiscount"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
                <Label htmlFor="hasDiscount" className="cursor-pointer">
                  Add discount for this product
                </Label>
              </div>

              {hasDiscount && (
                <div className="space-y-1.5">
                  <Label htmlFor="discountPrice">Discount price</Label>
                  <Input
                    id="discountPrice"
                    type="number"
                    step="0.01"
                    min={0}
                    {...register('discountPrice')}
                  />
                  {errors.discountPrice && (
                    <p className="text-xs text-destructive">
                      {errors.discountPrice.message}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Different Options card (UI only — no API endpoint) */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">Different Options</h2>
                <Switch
                  id="hasOptions"
                  checked={hasOptions}
                  onCheckedChange={setHasOptions}
                />
              </div>

              {hasOptions && (
                <div className="space-y-4">
                  {options.map((opt, i) => (
                    <div key={i} className="space-y-2 rounded-lg border border-border p-3">
                      <div className="flex items-center gap-2">
                        <Input
                          placeholder={`Option ${i + 1} name`}
                          value={opt.name}
                          onChange={(e) => updateOption(i, { name: e.target.value })}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setOptions((prev) => prev.filter((_, j) => j !== i))
                          }
                          aria-label="Remove option"
                          className="shrink-0 text-destructive hover:opacity-70"
                        >
                          <X className="size-4" />
                        </button>
                      </div>
                      <TagInput
                        value={opt.values}
                        onChange={(vals) => updateOption(i, { values: vals })}
                        placeholder="Add value, press Enter"
                      />
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setOptions((prev) => [...prev, { name: '', values: [] }])
                    }
                  >
                    <Plus className="mr-2 size-4" />
                    Add more
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* ─── Right column ─── */}
          <div className="space-y-6">
            {/* Colour card */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">Colour</h2>
                <button
                  type="button"
                  onClick={() => setShowColorModal(true)}
                  className="text-xs text-primary hover:underline"
                >
                  ✓ Manage colours
                </button>
              </div>
              <Controller
                name="colorId"
                control={control}
                render={({ field }) => (
                  <ColorPicker
                    options={colorOptions}
                    value={field.value > 0 ? field.value : null}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.colorId && (
                <p className="text-xs text-destructive">{errors.colorId.message}</p>
              )}
            </div>

            {/* Tags card (UI only — no API endpoint for tags) */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <h2 className="font-semibold">Tags</h2>
              <TagInput
                value={tags}
                onChange={setTags}
                placeholder="Add tag, press Enter"
              />
            </div>

            {/* Images card */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <h2 className="font-semibold">Images</h2>
              <FileUploader
                files={allImages}
                onFilesSelected={(files) =>
                  setLocalFiles((prev) => [...prev, ...files])
                }
                onRemove={handleRemoveImage}
              />
            </div>
          </div>
        </div>
      </form>

      {/* Colour management modal (create / rename / delete) */}
      <ColorManagerDialog
        open={showColorModal}
        onOpenChange={setShowColorModal}
        colors={colors}
        onChanged={refetchColors}
      />
    </div>
  )
}
