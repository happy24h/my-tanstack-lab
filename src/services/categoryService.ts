import axiosInstance from '../lib/axios'
import type { ApiResponse, PaginatedData } from '../types/api.types'
import { API_ENDPOINTS, DEFAULT_QUERY_PARAMS } from '../constants'

export interface Category {
  _id: string
  name: string
  slug: string
  type: string
  websiteId: string
  createdAt: string
}

export interface GetCategoriesParams {
  current?: number
  pageSize?: number
  type?: string
  websiteId?: string
}

export const categoryKeys = {
  all: ['categories'] as const,
  lists: () => [...categoryKeys.all, 'list'] as const,
  list: (params: GetCategoriesParams) => [...categoryKeys.lists(), params] as const,
  detail: (id: string) => [...categoryKeys.all, 'detail', id] as const,
}

export const getCategories = (
  params: GetCategoriesParams = {},
): Promise<ApiResponse<PaginatedData<Category>>> => {
  return axiosInstance.get(API_ENDPOINTS.CATEGORIES, {
    params: { ...DEFAULT_QUERY_PARAMS.categories, ...params },
  })
}
