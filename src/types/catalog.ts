/** Родительская категория (GET /Category/get-categories). */
export interface CategoryItem {
  id: number
  categoryName: string
  categoryImage?: string
}

/** Подкатегория (GET /SubCategory/get-sub-category). Поле SubCategoryId отправляется в POST/PUT /Product. */
export interface SubCategoryItem {
  id: number
  subCategoryName: string
  categoryId?: number
  categoryName?: string
}

/** Бренд (GET /Brand/get-brands). */
export interface BrandItem {
  id: number
  brandName: string
}

/** Цвет (GET /Color/get-colors). */
export interface ColorItem {
  id: number
  colorName: string
  colorHex: string
}
