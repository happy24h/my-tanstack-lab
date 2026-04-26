/**
 * Hằng số ứng dụng
 * Tập trung những giá trị được dùng lặp lại ở nhiều nơi
 * Thay đổi một nơi → tất cả chỗ dùng đều cập nhật
 */

// ============================================
// Phân trang
// ============================================
export const PAGINATION = {
  DEFAULT_CURRENT: 1,
  DEFAULT_PAGE_SIZE: 9,
} as const

// ============================================
// Multi-tenant
// ============================================
export const MULTI_TENANT = {
  DEFAULT_WEBSITE_ID: 'my-blog',
  DEFAULT_CATEGORY_TYPE: 'POST',
} as const

// ============================================
// API Endpoints
// ============================================
export const API_ENDPOINTS = {
  POSTS: '/posts',
  CATEGORIES: '/category',
  PRODUCTS: '/product',
} as const

// ============================================
// Cache & Performance
// ============================================
export const CACHE_TIMES = {
  FIVE_MINUTES: 5 * 60 * 1000,
  TEN_MINUTES: 10 * 60 * 1000,
} as const

// ============================================
// Mẫu Query Params (dùng cho getXxx functions)
// ============================================
export const DEFAULT_QUERY_PARAMS = {
  posts: {
    current: PAGINATION.DEFAULT_CURRENT,
    pageSize: PAGINATION.DEFAULT_PAGE_SIZE,
  },
  categories: {
    current: PAGINATION.DEFAULT_CURRENT,
    pageSize: PAGINATION.DEFAULT_PAGE_SIZE,
    type: MULTI_TENANT.DEFAULT_CATEGORY_TYPE,
    websiteId: MULTI_TENANT.DEFAULT_WEBSITE_ID,
  },
  products: {
    current: PAGINATION.DEFAULT_CURRENT,
    pageSize: PAGINATION.DEFAULT_PAGE_SIZE,
    websiteId: MULTI_TENANT.DEFAULT_WEBSITE_ID,
  },
} as const

// ============================================
// UI Constants
// ============================================
export const UI = {
  MAX_WIDTH_CONTAINER: '900px',
  SPACING: {
    SMALL: '8px',
    MEDIUM: '12px',
    LARGE: '16px',
    EXTRA_LARGE: '32px',
  },
  BORDER_RADIUS: '8px',
  COLORS: {
    BORDER: '#e0e0e0',
    TEXT_SECONDARY: '#888',
    TEXT_MUTED: '#666',
    PRICE: '#e53e3e',
    BG_LIGHT: '#f0f0f0',
  },
  THUMBNAIL_SIZE: {
    SMALL_WIDTH: '80px',
    SMALL_HEIGHT: '60px',
    MEDIUM_WIDTH: '120px',
    GRID_COL: 'repeat(auto-fill, minmax(200px, 1fr))',
  },
} as const
