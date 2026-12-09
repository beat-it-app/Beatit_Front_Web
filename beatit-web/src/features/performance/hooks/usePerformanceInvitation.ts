import { useCallback } from 'react'
import { useAsync } from '@/shared/hooks/useAsync'
import { fetchPerformanceInvitation } from '../api'

export function usePerformanceInvitation(publicId: string) {
  const load = useCallback(() => fetchPerformanceInvitation(publicId), [publicId])
  return useAsync(load)
}
