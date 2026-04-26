export interface PaginatedMeta {
  current: number
  pageSize: number
  pages: number
  total: number
}

export interface ApiResponse<T> {
  data: T
  message?: string
  statusCode?: number
}

export interface PaginatedData<T> {
  result: T[]
  meta: PaginatedMeta
}
