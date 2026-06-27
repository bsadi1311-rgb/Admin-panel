import { z } from 'zod'

// z.number() (not z.coerce) keeps the Resolver<ProductFormValues> type correct.
// Number inputs use `valueAsNumber: true` in register() to convert strings.
export const productFormSchema = z
  .object({
    productName: z.string().min(1, 'Required').max(100, 'Max 100 characters'),
    code: z.string().min(1, 'Required'),
    description: z
      .string()
      .refine(
        (v) => v.replace(/<[^>]*>/g, '').trim().length > 0,
        'Description is required',
      ),
    subCategoryId: z.number().int().min(1, 'Select a category'),
    brandId: z.number().int().min(1, 'Select a brand'),
    colorId: z.number().int().min(1, 'Select a color'),
    price: z
      .number({ error: 'Required' })
      .positive('Must be greater than 0'),
    quantity: z
      .number({ error: 'Required' })
      .int()
      .min(0, 'Cannot be negative'),
    hasDiscount: z.boolean(),
    discountPrice: z
      .number({ error: 'Enter a valid number' })
      .nonnegative()
      .optional(),
    weight: z.string().optional(),
    size: z.string().optional(),
  })
  .refine(
    (v) =>
      !v.hasDiscount ||
      (typeof v.discountPrice === 'number' &&
        !isNaN(v.discountPrice) &&
        v.discountPrice >= 0),
    {
      message: 'Discount price is required when discount is enabled',
      path: ['discountPrice'],
    },
  )

export type ProductFormValues = z.infer<typeof productFormSchema>
