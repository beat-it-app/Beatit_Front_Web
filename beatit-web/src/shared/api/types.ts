export interface ApiResponse<T> {
  success: boolean
  status: number | string
  message: string | null
  data: T
}
