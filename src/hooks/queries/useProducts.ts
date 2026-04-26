// ---------------------------------------------------------------
// useProducts.ts
// Custom hook: cầu nối giữa component và productService.
// Component KHÔNG gọi useQuery hay getProducts trực tiếp —
// chỉ gọi hook này, giúp tách biệt "UI logic" và "data fetching".
// ---------------------------------------------------------------

// useQuery: hook chính của TanStack Query để fetch và cache dữ liệu.
// Nó tự xử lý: loading state, error state, caching, refetch, stale-time...
import { useQuery } from '@tanstack/react-query'

import { getProducts, productKeys, type GetProductsParams } from '../../services/productService'

// params có giá trị mặc định là {} — gọi useProducts() không cần truyền gì vẫn chạy được.
export const useProducts = (params: GetProductsParams = {}) => {
  return useQuery({
    // queryKey: định danh cache — React Query dùng key này để:
    //   • Tìm cache cũ còn dùng được không (tránh gọi API trùng lặp)
    //   • Tự động refetch khi key thay đổi (vd: đổi trang → key mới → fetch lại)
    //   • Cho phép invalidate đúng nhóm dữ liệu sau mutation
    queryKey: productKeys.list(params),

    // queryFn: hàm thực sự gọi API, chỉ được chạy khi:
    //   • Cache chưa có dữ liệu
    //   • Cache đã stale (hết hạn)
    //   • Được yêu cầu refetch
    queryFn: () => getProducts(params),
  })
}
