import axios, { type AxiosError } from 'axios'

export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public originalError?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

/**
 * Normalize error từ API hoặc network → ApiError object
 * Giúp component xử lý error một cách consistent
 */
export const normalizeError = (error: unknown): ApiError => {
  // Axios error
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message ?? error.message
    const statusCode = error.response?.status
    return new ApiError(message, statusCode, error)
  }

  // Error object thường
  if (error instanceof Error) {
    return new ApiError(error.message, undefined, error)
  }

  // Unknown error
  return new ApiError('Có lỗi không xác định', undefined, error)
}

/**
 * Log error một cách có cấu trúc
 * Có thể mở rộng để gửi lên Sentry, analytics, v.v.
 */
export const logError = (error: ApiError, context?: string) => {
  const timestamp = new Date().toISOString()
  const prefix = context ? `[${context}]` : '[Error]'

  console.error(`${prefix} ${timestamp}`, {
    message: error.message,
    statusCode: error.statusCode,
    stack: error.stack,
    originalError: error.originalError,
  })

  // TODO: Có thể gửi lên Sentry, Datadog, v.v.
  // if (import.meta.env.PROD) {
  //   Sentry.captureException(error)
  // }
}

/**
 * Retry logic cho failed requests
 * Dùng trong axios interceptor hoặc React Query retry
 */
export const shouldRetry = (error: AxiosError): boolean => {
  // Không retry nếu là client error (4xx)
  if (error.status && error.status >= 400 && error.status < 500) {
    return false
  }

  // Retry nếu là server error (5xx) hoặc network error
  return true
}

/**
 * User-friendly error message
 * Dùng để hiển thị message phù hợp cho user
 */
export const getUserFriendlyMessage = (error: ApiError): string => {
  if (!error.statusCode) {
    return 'Không thể kết nối đến server. Vui lòng kiểm tra kết nối internet.'
  }

  switch (error.statusCode) {
    case 400:
      return 'Dữ liệu gửi lên không hợp lệ. Vui lòng kiểm tra lại.'
    case 401:
      return 'Bạn chưa đăng nhập. Vui lòng đăng nhập để tiếp tục.'
    case 403:
      return 'Bạn không có quyền thực hiện hành động này.'
    case 404:
      return 'Dữ liệu không tìm thấy.'
    case 500:
      return 'Có lỗi ở server. Vui lòng thử lại sau.'
    case 503:
      return 'Server đang bảo trì. Vui lòng thử lại sau.'
    default:
      return error.message || 'Có lỗi xảy ra. Vui lòng thử lại.'
  }
}
