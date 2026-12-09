import { useCallback } from 'react'
import { useAsync } from '@/shared/hooks/useAsync'
import { fetchPerformanceDetail } from '../api'

export function usePerformanceDetail(publicId: string) {
  const load = useCallback(() => fetchPerformanceDetail(publicId), [publicId])
  return useAsync(load)
}
