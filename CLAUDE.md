# CLAUDE.md

Hướng dẫn cho Claude Code khi làm việc với dự án này.

## Lệnh thường dùng

```bash
npm run dev        # Khởi động dev server (Vite)
npm run build      # Build production
npm run preview    # Preview build production
npm run lint       # Kiểm tra ESLint
```

Dự án này chưa cấu hình bộ test.

## Tổng quan kiến trúc

**Stack:** Vite + React 19 + TypeScript + TanStack React Query + Axios

Đây là SPA client-side, fetch dữ liệu từ backend REST API (`VITE_API_BASE_URL`).

### Cấu trúc folder

```
src/
├── types/
│   └── api.types.ts               ← Generic types: ApiResponse<T>, PaginatedData<T>
├── lib/
│   ├── axios.ts                   ← Axios instance + interceptors (auth, error normalize)
│   └── queryClient.ts             ← QueryClient singleton (staleTime, gcTime, retry)
├── services/
│   ├── postService.ts             ← API calls + Query Key Factory
│   ├── categoryService.ts
│   └── productService.ts
├── hooks/
│   └── queries/
│       ├── usePosts.ts            ← Custom query hooks (không dùng useQuery trực tiếp)
│       ├── useCategories.ts
│       └── useProducts.ts
├── App.tsx                        ← Gọi hooks, render UI
└── main.tsx                       ← QueryClientProvider + bootstrap
```

### Luồng dữ liệu

```
Component → useXxx (hook) → queryFn (getXxx) → axios → API
                              ↓
                        Response interceptor unwrap data
```

### API Response Structure

Tất cả endpoint trả về format:
```ts
{
  data: {
    result: T[],
    meta: { current, pageSize, pages, total }
  }
}
```

**Quan trọng:** Axios response interceptor đã unwrap `response.data`, nên:
```ts
// ✅ đúng
const res = await getPosts();
res.data.result;    // mảng posts

// ❌ sai
res.data.data.result;  // đã được unwrap rồi
```

### Service Layer & Query Key Factory

Mỗi service (`postService`, `categoryService`, v.v.) có cấu trúc:

```ts
// Query Key Factory — dễ invalidate, type-safe
export const postKeys = {
  all: ['posts'] as const,
  lists: () => [...postKeys.all, 'list'] as const,
  list: (params) => [...postKeys.lists(), params] as const,
  detail: (id) => [...postKeys.all, 'detail', id] as const,
}

// API function (pure, không dùng hook)
export const getPosts = (params) => axiosInstance.get('/posts', { params })
```

Để invalidate cache sau mutation:
```ts
queryClient.invalidateQueries({ queryKey: postKeys.lists() })
```

### Custom Hooks Pattern

Component không gọi `useQuery` trực tiếp — chỉ dùng custom hooks từ `src/hooks/queries/`:

```ts
// ✅ đúng
const { data, isLoading, error } = usePosts({ current: 1, pageSize: 9 })

// ❌ tránh
useQuery({ queryKey: [...], queryFn: () => getPosts(...) })
```

**Lý do:** Dễ mock test, dễ refactor, component không phụ thuộc TanStack Query.

### Axios Interceptors

**Request interceptor:** Inject auth token từ localStorage
```ts
const token = localStorage.getItem('access_token')
if (token) config.headers.Authorization = `Bearer ${token}`
```

**Response interceptor:** 
- Unwrap `response.data`
- Normalize error → luôn throw `Error` object với `.message` từ API

### Hệ thống Type

[src/types/api.types.ts](src/types/api.types.ts):
- `ApiResponse<T>` — wrapper chung: `{ data: T, message?, statusCode? }`
- `PaginatedData<T>` — phân trang: `{ result: T[], meta: PaginatedMeta }`
- `PaginatedMeta` — metadata: `{ current, pageSize, pages, total }`

Entity types (Post, Category, Product) định nghĩa trong service files tương ứng.

### QueryClient Configuration

[src/lib/queryClient.ts](src/lib/queryClient.ts):
- `staleTime: 5 * 60 * 1000` — 5 phút: dữ liệu được coi là "tươi"
- `gcTime: 10 * 60 * 1000` — 10 phút: cache bị xóa nếu không dùng
- `retry: 1` — chỉ retry 1 lần khi lỗi
- `refetchOnWindowFocus: false` — không tự fetch lại khi focus tab

**Important:** `queryClient` là singleton — có thể import từ bất kỳ đâu để `invalidateQueries`:
```ts
import { queryClient } from '@/lib/queryClient'
queryClient.invalidateQueries({ queryKey: postKeys.all })
```

### Biến môi trường

File [.env](.env) và [.env.example](.env.example):

| Biến | Ví dụ | Mục đích |
|---|---|---|
| `VITE_API_BASE_URL` | `https://api.happy24h.click/api/v1` | Base URL backend API |

> Vite yêu cầu prefix `VITE_` để expose ra client-side. Access via `import.meta.env.VITE_API_BASE_URL`

### Multi-tenant

Posts, categories, products được filter theo `websiteId` (slug như `"my-blog"`):
```ts
getCategories({ type: 'POST', websiteId: 'my-blog' })
getProducts({ websiteId: 'my-blog' })
```

Default params được set trong service functions.

### Error Handling

Mọi error đều được normalize thành `Error` object:
```ts
const { error } = usePosts()
error?.message  // luôn có message từ API hoặc network error
```

Component chỉ cần xử lý `isError` + `error.message`.

### DevTools

TanStack React Query DevTools được enable ở [src/main.tsx](src/main.tsx):
- Nút nhỏ ở góc dưới màn hình để debug cache, queries, mutations
- Chỉ enable khi `NODE_ENV === development`
