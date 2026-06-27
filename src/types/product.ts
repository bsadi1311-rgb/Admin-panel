/** Элемент списка товаров (GET /Product/get-products → data.products[]). */
export interface ProductListItem {
  id: number
  productName: string
  /** Имя файла картинки (полный URL строится через IMAGE_URL). */
  image: string | null
  /** Цвет — строка (имя или hex), API не отдаёт colorId в списке. */
  color: string
  price: number
  hasDiscount: boolean
  discountPrice: number
  quantity: number
  categoryId: number
  categoryName: string
}

export interface RefColor {
  id: number
  colorName: string
}

export interface RefBrand {
  id: number
  brandName: string
}

/** Тело data ответа get-products: список + справочники + диапазон цен. */
export interface GetProductsData {
  products: ProductListItem[]
  colors: RefColor[]
  brands: RefBrand[]
  minMaxPrice: { minPrice: number; maxPrice: number }
}

/** Конверт ответа get-products (data — объект, а не массив). */
export interface ProductsPagedResponse {
  data: GetProductsData | null
  errors: string[]
  statusCode: number
  pageNumber: number
  pageSize: number
  totalPage: number
  totalRecord: number
}

/** Картинка в карточке товара (GET /Product/get-product-by-id → images[]). */
export interface ProductDetailImage {
  id: number
  /** Имя файла (поле в API называется `images`). */
  images: string
}

/**
 * Полная карточка товара (GET /Product/get-product-by-id → data).
 * ⚠️ Бренд и цвет приходят строками (brand/color), без id — для предзаполнения
 * формы их сопоставляем по имени со справочниками colors/brands.
 */
export interface ProductDetail {
  id: number
  productName: string
  description: string
  code: string
  brand: string
  color: string
  price: number
  hasDiscount: boolean
  discountPrice: number
  quantity: number
  weight: string | null
  size: string | null
  subCategoryId: number
  images: ProductDetailImage[]
}

/** Параметры PUT /Product/update-product (query params, Swagger). */
export interface UpdateProductParams {
  Id: number
  BrandId: number
  ColorId: number
  ProductName: string
  Description: string
  Quantity: number
  Code: string
  Price: number
  HasDiscount: boolean
  DiscountPrice?: number
  SubCategoryId: number
  Weight?: string
  Size?: string
}

/** Параметры фильтрации GET /Product/get-products (ТЗ §7.6, Swagger). */
export interface GetProductsParams {
  ProductName?: string
  MinPrice?: number
  MaxPrice?: number
  BrandId?: number
  ColorId?: number
  CategoryId?: number
  SubcategoryId?: number
  PageNumber?: number
  PageSize?: number
}
