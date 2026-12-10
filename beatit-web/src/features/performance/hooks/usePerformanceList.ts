import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchPerformanceList } from '../api'
import type { PerformanceFilter, PerformanceList, PerformanceListItem } from '../types'

export interface PerformanceListEntry extends PerformanceListItem {
  isPast: boolean
}

type Status = 'loading' | 'ready' | 'error'

const toEntries = ({ upcoming, past }: PerformanceList): PerformanceListEntry[] => [
  ...upcoming.map((item) => ({ ...item, isPast: false })),
  ...past.map((item) => ({ ...item, isPast: true })),
]

export function usePerformanceList(filter: PerformanceFilter, keyword: string) {
  const [entries, setEntries] = useState<PerformanceListEntry[]>([])
  const [page, setPage] = useState(0)
  const [hasNext, setHasNext] = useState(false)
  const [status, setStatus] = useState<Status>('loading')
  // 검색어를 빠르게 바꾸면 응답이 요청 순서와 다르게 올 수 있다. 가장 마지막 요청의 응답만 반영한다
  const latestRequest = useRef(0)

  const load = useCallback(
    async (nextPage: number) => {
      const requestId = ++latestRequest.current
      setStatus('loading')
      try {
        const result = await fetchPerformanceList({ filter, keyword, page: nextPage })
        if (requestId !== latestRequest.current) return
        setEntries((previous) => (nextPage === 0 ? toEntries(result) : [...previous, ...toEntries(result)]))
        setPage(nextPage)
        setHasNext(result.hasNext)
        setStatus('ready')
      } catch {
        if (requestId === latestRequest.current) setStatus('error')
      }
    },
    [filter, keyword],
  )

  useEffect(() => {
    void load(0)
  }, [load])

  return { entries, hasNext, status, loadMore: () => load(page + 1), retry: () => load(page) }
}
