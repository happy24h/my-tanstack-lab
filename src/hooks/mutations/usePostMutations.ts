import { useMutation, type UseMutationOptions } from '@tanstack/react-query'
import { queryClient } from '../../lib/queryClient'
import axiosInstance from '../../lib/axios'
import type { Post } from '../../services/postService'
import { postKeys } from '../../services/postService'

export interface CreatePostPayload {
  title: string
  content: string
  thumbnail?: string
}

export type UpdatePostPayload = Partial<CreatePostPayload>

// Tạo post mới
export const useCreatePost = (
  options?: UseMutationOptions<Post, Error, CreatePostPayload>,
) => {
  return useMutation({
    mutationFn: async (data: CreatePostPayload) => {
      const response = await axiosInstance.post('/posts', data)
      return response.data
    },
    onSuccess: () => {
      // Invalidate cache → tự động refetch danh sách posts
      queryClient.invalidateQueries({ queryKey: postKeys.lists() })
    },
    ...options,
  })
}

// Cập nhật post
export const useUpdatePost = (
  id: string,
  options?: UseMutationOptions<Post, Error, UpdatePostPayload>,
) => {
  return useMutation({
    mutationFn: async (data: UpdatePostPayload) => {
      const response = await axiosInstance.put(`/posts/${id}`, data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.lists() })
      queryClient.invalidateQueries({ queryKey: postKeys.detail(id) })
    },
    ...options,
  })
}

// Xóa post
export const useDeletePost = (
  id: string,
  options?: UseMutationOptions<void, Error, void>,
) => {
  return useMutation({
    mutationFn: async () => {
      await axiosInstance.delete(`/posts/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.lists() })
    },
    ...options,
  })
}
