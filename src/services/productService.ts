// ---------------------------------------------------------------
// productService.ts
// Tầng "service": chịu trách nhiệm duy nhất là giao tiếp với API.
// Không chứa logic React, không biết component nào đang dùng nó.
// ---------------------------------------------------------------

// axiosInstance là axios đã được cấu hình sẵn baseURL, header, interceptor...
// Dùng instance này thay vì axios gốc để không phải lặp lại config ở mỗi chỗ.
import axiosInstance from '../lib/axios'

// ApiResponse<T>   : wrapper chung cho mọi response { data, message, statusCode }
// PaginatedData<T> : wrapper cho dữ liệu phân trang { result[], meta }
import type { ApiResponse, PaginatedData } from '../types/api.types'

// Import constants (pagination, default params, endpoints...)
import { API_ENDPOINTS, DEFAULT_QUERY_PARAMS } from '../constants'

// ---------------------------------------------------------------
// 1. Kiểu dữ liệu (TypeScript Interface)
// ---------------------------------------------------------------

// Mô tả hình dạng của MỘT sản phẩm trả về từ API.
// Giúp TypeScript báo lỗi ngay nếu truy cập sai field.
export interface Product {
  _id: string
  title: string
  price: number
  thumbnail: string
  description: string
  createdAt: string
}

// Mô tả các tham số được phép truyền vào khi gọi API danh sách sản phẩm.
// Dấu "?" nghĩa là optional — không bắt buộc phải truyền.
export interface GetProductsParams {
  current?: number    // trang hiện tại
  pageSize?: number   // số item mỗi trang
  websiteId?: string  // lọc theo website
}

// ---------------------------------------------------------------
// 2. Query Key Factory
// ---------------------------------------------------------------

// Query key là "tên định danh" để React Query lưu cache.
// Dùng factory thay vì string thô để:
//   - Tránh viết sai tên key ở nhiều nơi
//   - Dễ invalidate đúng nhóm cache khi cần (vd: sau khi thêm sản phẩm)
//
// Ví dụ các key sinh ra:
//   productKeys.all          → ['products']
//   productKeys.lists()      → ['products', 'list']
//   productKeys.list({...})  → ['products', 'list', { current:1, pageSize:9 }]
//   productKeys.detail('id') → ['products', 'detail', 'abc123']
export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (params: GetProductsParams) => [...productKeys.lists(), params] as const,
  detail: (id: string) => [...productKeys.all, 'detail', id] as const,
}

// ---------------------------------------------------------------
// 3. Hàm gọi API
// ---------------------------------------------------------------

// Hàm thuần túy: nhận params → gọi API → trả về Promise với kiểu rõ ràng.
// Không dùng hook, không side-effect → dễ test, dễ tái sử dụng.
//
// Spread "...params" ở cuối cho phép caller ghi đè giá trị mặc định.
// Ví dụ: getProducts({ pageSize: 20 }) → gửi pageSize=20 thay vì 9.
export const getProducts = (
  params: GetProductsParams = {},
): Promise<ApiResponse<PaginatedData<Product>>> => {
  return axiosInstance.get(API_ENDPOINTS.PRODUCTS, {
    params: { ...DEFAULT_QUERY_PARAMS.products, ...params },
  })
}
