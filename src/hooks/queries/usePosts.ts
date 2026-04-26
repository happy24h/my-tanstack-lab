import { useQuery } from '@tanstack/react-query'
import { getPosts, postKeys, type GetPostsParams } from '../../services/postService'

// Component không gọi useQuery trực tiếp — chỉ dùng hook này
export const usePosts = (params: GetPostsParams = {}) => {
  return useQuery({
    queryKey: postKeys.list(params),
    queryFn: () => getPosts(params),
  })
}
