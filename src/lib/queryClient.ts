import { QueryClient } from '@tanstack/react-query'

// Singleton — import trực tiếp khi cần invalidate ngoài React context
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,   // 5 phút: không refetch nếu data còn "tươi"
      gcTime: 10 * 60 * 1000,     // 10 phút: xóa cache sau khi không dùng
      retry: 1,                    // chỉ retry 1 lần khi lỗi
      refetchOnWindowFocus: false, // không tự fetch lại khi focus tab
    },
    mutations: {
      retry: 0,
    },
  },
})
