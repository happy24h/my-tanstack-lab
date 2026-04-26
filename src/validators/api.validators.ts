import { z } from 'zod'

/**
 * Validators cho API responses
 * Dùng để validate & parse response trước khi dùng trong component
 * Catch bugs sớm nếu API thay đổi structure
 */

// ==================== Common ====================
export const PaginatedMetaSchema = z.object({
  current: z.number(),
  pageSize: z.number(),
  pages: z.number(),
  total: z.number(),
})

export const ApiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    data: dataSchema,
    message: z.string().optional(),
    statusCode: z.number().optional(),
  })

// ==================== Post ====================
export const PostSchema = z.object({
  _id: z.string(),
  title: z.string(),
  content: z.string(),
  thumbnail: z.string().optional(),
  createdAt: z.string(),
})

export const PaginatedPostsSchema = z.object({
  result: z.array(PostSchema),
  meta: PaginatedMetaSchema,
})

export const PostResponseSchema = ApiResponseSchema(PaginatedPostsSchema)

// ==================== Category ====================
export const CategorySchema = z.object({
  _id: z.string(),
  name: z.string(),
  slug: z.string(),
  type: z.string(),
  websiteId: z.string(),
  createdAt: z.string(),
})

export const PaginatedCategoriesSchema = z.object({
  result: z.array(CategorySchema),
  meta: PaginatedMetaSchema,
})

export const CategoryResponseSchema = ApiResponseSchema(PaginatedCategoriesSchema)

// ==================== Product ====================
export const ProductSchema = z.object({
  _id: z.string(),
  title: z.string(),
  price: z.number(),
  thumbnail: z.string().optional(),
  description: z.string().optional(),
  createdAt: z.string(),
})

export const PaginatedProductsSchema = z.object({
  result: z.array(ProductSchema),
  meta: PaginatedMetaSchema,
})

export const ProductResponseSchema = ApiResponseSchema(PaginatedProductsSchema)

// ==================== Export Types ====================
export type PostResponse = z.infer<typeof PostResponseSchema>
export type CategoryResponse = z.infer<typeof CategoryResponseSchema>
export type ProductResponse = z.infer<typeof ProductResponseSchema>
