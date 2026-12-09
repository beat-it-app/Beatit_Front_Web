import type { ApiResponse } from '@/shared/api/types'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

export class ApiError extends Error {}

type Params = Record<string, string | number | undefined>

export async function getData<T>(path: string, params: Params = {}): Promise<T> {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') query.set(key, String(value))
  }
  const queryString = query.toString()
  const url = `${BASE_URL}${path}${queryString ? `?${queryString}` : ''}`

  const response = await fetch(url)
  const body = (await response.json().catch(() => null)) as ApiResponse<T> | null

  if (!response.ok || !body?.success) {
    throw new ApiError(body?.message ?? '요청을 처리하지 못했어요.')
  }
  return body.data
}
