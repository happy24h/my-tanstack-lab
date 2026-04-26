import axiosInstance from '../lib/axios'
import type { ApiResponse, PaginatedData } from '../types/api.types'

export interface Post {
  _id: string
  title: string
  content: string
  thumbnail: string
  createdAt: string
}

export interface GetPostsParams {
  current?: number
  pageSize?: number
}

// Query Key Factory — centralize key management, dễ invalidate chính xác
export const postKeys = {
  all: ['posts'] as const,
  lists: () => [...postKeys.all, 'list'] as const,
  list: (params: GetPostsParams) => [...postKeys.lists(), params] as const,
  detail: (id: string) => [...postKeys.all, 'detail', id] as const,
}

export const getPosts = (
  params: GetPostsParams = {},
): Promise<ApiResponse<PaginatedData<Post>>> => {
  return axiosInstance.get('/posts', {
    params: { current: 1, pageSize: 9, ...params },
  })
}
