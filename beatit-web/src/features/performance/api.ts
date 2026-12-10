import { getData } from '@/shared/api/http'
import { mockDetail, mockInvitation, mockList } from './mock'
import type {
  PerformanceDetail,
  PerformanceFilter,
  PerformanceInvitation,
  PerformanceList,
} from './types'

// .env의 VITE_USE_MOCK=true면 서버 대신 mock.ts의 가짜 데이터를 사용한다
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

interface ListParams {
  filter: PerformanceFilter
  keyword: string
  page: number
}

export function fetchPerformanceList({ filter, keyword, page }: ListParams): Promise<PerformanceList> {
  if (USE_MOCK) return mockList(filter, keyword)
  return getData<PerformanceList>('/performances', { filter, keyword, page })
}

export function fetchPerformanceDetail(publicId: string): Promise<PerformanceDetail> {
  if (USE_MOCK) return mockDetail(publicId)
  return getData<PerformanceDetail>(`/performances/${publicId}`)
}

export function fetchPerformanceInvitation(publicId: string): Promise<PerformanceInvitation> {
  if (USE_MOCK) return mockInvitation(publicId)
  return getData<PerformanceInvitation>(`/performances/${publicId}/invitation`)
}
