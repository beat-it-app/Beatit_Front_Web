import type { ApiResponse } from '@/shared/api/types'

// 브라우저는 항상 같은 사이트의 /api로 요청하고, 실제 백엔드로는 프록시가 넘겨준다
const BASE_URL = '/api'

export class ApiError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

const STATUS_MESSAGES: Record<number, string> = {
  401: '로그인이 필요한 정보라 불러오지 못했어요.',
  403: '볼 수 있는 권한이 없어요.',
  404: '공연을 찾을 수 없어요.',
}

type Params = Record<string, string | number | undefined>

export async function getData<T>(path: string, params: Params = {}): Promise<T> {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') query.set(key, String(value))
  }
  const queryString = query.toString()
  const url = `${BASE_URL}${path}${queryString ? `?${queryString}` : ''}`

  let response: Response
  try {
    response = await fetch(url, { headers: { Accept: 'application/json' } })
  } catch {
    throw new ApiError('서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.', 0)
  }

  const body = (await response.json().catch(() => null)) as ApiResponse<T> | null

  if (!response.ok || !body?.success) {
    const message = STATUS_MESSAGES[response.status] ?? body?.message ?? '요청을 처리하지 못했어요.'
    throw new ApiError(message, response.status)
  }
  return body.data
}
