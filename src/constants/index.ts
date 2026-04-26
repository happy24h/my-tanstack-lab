/**
 * Hằng số ứng dụng
 * Tập trung những giá trị được dùng lặp lại ở nhiều nơi
 * Thay đổi một nơi → tất cả chỗ dùng đều cập nhật
 */

// ============================================
// Site Config — thay đổi khi dùng cho dự án khác
// ============================================
export const SITE = {
  NAME: 'My Blog',
  NAV_LINKS: [
    { label: 'Trang chủ', href: '/' },
    { label: 'Bài viết', href: '/posts' },
    { label: 'Giới thiệu', href: '/about' },
    { label: 'Sản phẩm', href: '/products' },
  ],
  FOOTER: {
    SUBSCRIBE: {
      TITLE: 'Theo dõi',
      DESCRIPTION: 'Hãy đăng ký để nhận bài viết mới nhất qua email tài khoản của bạn.',
      BUTTON: 'Đăng ký ngay',
    },
    ABOUT: {
      TITLE: 'Giới thiệu',
      DESCRIPTION: 'Blog được xây dựng với phương châm "Chia sẻ không giới hạn". Là blog cộng đồng – chia sẻ kiến thức về cuộc sống, sức khỏe, công việc, học tập hoàn toàn miễn phí.',
    },
    CONTACT: {
      TITLE: 'Liên hệ',
      ADDRESS: 'Xóm 5 Thôn 1, Xã Yên Lãng, TP.Hà Nội',
      EMAIL: 'vietanhhappy99@gmail.com',
      FACEBOOK_NAME: 'Việt Anh',
    },
    SOCIAL_LINKS: [
      { label: 'Facebook', href: '#', color: '#1877f2' },
      { label: 'LinkedIn', href: '#', color: '#0a66c2' },
      { label: 'YouTube', href: '#', color: '#ff0000' },
      { label: 'Instagram', href: '#', color: '#e1306c' },
      { label: 'Telegram', href: '#', color: '#26a5e4' },
    ],
    COPYRIGHT: {
      YEARS: '2022 – 2025',
      DOMAIN: 'happy24h.click',
      AUTHOR: 'Việt Anh Blogger',
    },
  },
} as const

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
