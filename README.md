# TanStack Query + Axios - Production-Ready Template ⭐⭐⭐⭐

Một template chuẩn production cho các dự án React sử dụng **Vite + React 19 + TanStack Query + Axios**.

## 📋 Đặc điểm

✅ **Service Layer Pattern** - API calls tập trung trong `services/`  
✅ **Query Key Factory** - Dễ invalidate cache, type-safe  
✅ **Custom Hooks** - Component không biết useQuery hay Axios  
✅ **Axios Interceptors** - Auto auth token injection + error normalize  
✅ **Error Boundary** - Catch React errors, fallback UI  
✅ **Mutation Hooks** - Pattern cho create/update/delete  
✅ **Zod Validators** - Runtime validation cho API responses  
✅ **Constants File** - Tập trung magic strings/numbers  
✅ **Multi-tenant** - Support filter theo websiteId  
✅ **TypeScript Strict** - 100% type-safe  

## 🚀 Quick Start

### 1. Clone / Dùng làm Template

```bash
git clone <repo> my-project
cd my-project
npm install
```

### 2. Cấu hình Environment

```bash
cp .env.example .env
# Sửa VITE_API_BASE_URL thành backend URL của bạn
```

### 3. Chạy Dev Server

```bash
npm run dev
```

## 📁 Cấu trúc Project

```
src/
├── types/
│   └── api.types.ts                  ← Generic API types
├── lib/
│   ├── axios.ts                      ← Axios config + interceptors
│   ├── queryClient.ts                ← QueryClient singleton
│   └── errorHandler.ts               ← Error normalization
├── validators/
│   └── api.validators.ts             ← Zod schemas (runtime validation)
├── constants/
│   └── index.ts                      ← App constants (pagination, UI, etc)
├── services/
│   ├── postService.ts                ← API + Query Key Factory
│   ├── categoryService.ts
│   └── productService.ts
├── hooks/
│   ├── queries/
│   │   ├── usePosts.ts               ← Custom query hooks
│   │   ├── useCategories.ts
│   │   └── useProducts.ts
│   └── mutations/
│       └── usePostMutations.ts       ← Custom mutation hooks (create/update/delete)
├── components/
│   └── ErrorBoundary.tsx             ← Error boundary component
├── App.tsx
├── main.tsx
└── .env
```

## 🔑 Key Patterns

### 1. Service Layer + Query Key Factory

```ts
// src/services/postService.ts
export const postKeys = {
  all: ['posts'] as const,
  lists: () => [...postKeys.all, 'list'] as const,
  list: (params) => [...postKeys.lists(), params] as const,
  detail: (id) => [...postKeys.all, 'detail', id] as const,
}

export const getPosts = (params) => 
  axiosInstance.get('/posts', { params: { ...DEFAULT_QUERY_PARAMS.posts, ...params } })
```

### 2. Custom Hooks (Không dùng useQuery trực tiếp trong component)

```ts
// src/hooks/queries/usePosts.ts
export const usePosts = (params = {}) => {
  return useQuery({
    queryKey: postKeys.list(params),
    queryFn: () => getPosts(params),
  })
}
```

### 3. Mutation Hooks with Auto-Invalidation

```ts
// src/hooks/mutations/usePostMutations.ts
export const useCreatePost = (options?) => {
  return useMutation({
    mutationFn: (data) => axiosInstance.post('/posts', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.lists() })
    },
    ...options,
  })
}
```

### 4. Error Handling (Normalized)

```ts
// src/lib/errorHandler.ts
import { normalizeError, logError, getUserFriendlyMessage } from './errorHandler'

try {
  await getPosts()
} catch (error) {
  const apiError = normalizeError(error)
  logError(apiError, 'ComponentName')
  const message = getUserFriendlyMessage(apiError) // User-friendly message
}
```

### 5. Zod Runtime Validation

```ts
// src/validators/api.validators.ts
import { PostResponseSchema } from './validators/api.validators'

const response = await getPosts()
const validated = PostResponseSchema.parse(response) // Throws if invalid
```

### 6. Constants (Tập trung magic values)

```ts
// src/constants/index.ts
import { PAGINATION, MULTI_TENANT, UI, API_ENDPOINTS } from './constants'

// Dùng trong component
<div style={{ maxWidth: UI.MAX_WIDTH_CONTAINER }}>
  <button onClick={() => getCategories({ pageSize: PAGINATION.DEFAULT_PAGE_SIZE })}>
    Load
  </button>
</div>
```

## 🛠 Sử dụng trong Component

```tsx
import { usePosts } from './hooks/queries/usePosts'
import { useCreatePost } from './hooks/mutations/usePostMutations'

function PostList() {
  const { data, isLoading, error } = usePosts({ pageSize: 20 })
  const { mutate: createPost, isPending } = useCreatePost({
    onSuccess: () => alert('Tạo bài thành công!')
  })

  if (isLoading) return <div>Đang tải...</div>
  if (error) return <div>Lỗi: {error.message}</div>

  return (
    <div>
      <button onClick={() => createPost({ title: 'New' })}>
        {isPending ? 'Đang tạo...' : 'Tạo bài'}
      </button>
      {data?.data?.result?.map(post => <div key={post._id}>{post.title}</div>)}
    </div>
  )
}
```

## 📦 Đã cài đặt

```bash
npm install axios zod
```

## 📋 Production Checklist

| ✅ Hoàn thành | Tính năng |
|---|---|
| ✅ | Service layer + Query Key Factory |
| ✅ | Custom hooks (không useQuery trực tiếp) |
| ✅ | Axios interceptors (auth + error) |
| ✅ | Error Boundary component |
| ✅ | Mutation hooks pattern |
| ✅ | Zod validators |
| ✅ | Error handler (normalize + log + user-friendly) |
| ✅ | Constants file |
| ✅ | Multi-tenant support |
| ✅ | TypeScript strict mode |
| ⏳ | Tests (Vitest + React Testing Library) |
| ⏳ | Git hooks (Husky + lint-staged) |
| ⏳ | GitHub Actions |
| ⏳ | Deployment docs |

## 🎯 Dùng làm Template cho Dự án Mới

1. **Copy toàn bộ cấu trúc** → dùng cho dự án mới
2. **Thay đổi API endpoints** → sửa trong `src/services/`
3. **Thêm entity types mới** → copy pattern từ `postService.ts`
4. **Build components** → dùng custom hooks, không dùng `useQuery` trực tiếp
5. **Xử lý lỗi** → dùng `errorHandler.ts` + `ErrorBoundary`

## 💡 Điểm Nổi Bật

- **Zero Magic Strings** - Tất cả constants tập trung trong `src/constants/`
- **Type-Safe Query Keys** - `postKeys` là `const`, không sợ typo
- **Auto Token Injection** - Axios tự inject auth token từ localStorage
- **Error Normalization** - Mọi error đều là Error object, có `.message`
- **Easy Testing** - Service layer tách biệt, dễ mock
- **Easy Refactoring** - Component không biết Axios/React Query, dễ đổi lib

## 📝 Xem Thêm

- [CLAUDE.md](CLAUDE.md) - Architecture detail
- [PRODUCTION_CHECKLIST.md](PRODUCTION_CHECKLIST.md) - Checklist hoàn chỉnh

## 📚 Tham khảo

- [TanStack Query](https://tanstack.com/query/latest)
- [Axios](https://axios-http.com/)
- [Zod](https://zod.dev/)

---

**Status:** ⭐⭐⭐⭐⭐ Production-Ready | Ready to use as codebase template
