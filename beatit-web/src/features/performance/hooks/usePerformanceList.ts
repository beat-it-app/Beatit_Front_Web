import { useCallback, useEffect, useState } from 'react'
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

  const load = useCallback(
    async (nextPage: number) => {
      setStatus('loading')
      try {
        const result = await fetchPerformanceList({ filter, keyword, page: nextPage })
        setEntries((previous) => (nextPage === 0 ? toEntries(result) : [...previous, ...toEntries(result)]))
        setPage(nextPage)
        setHasNext(result.hasNext)
        setStatus('ready')
      } catch {
        setStatus('error')
      }
    },
    [filter, keyword],
  )

  useEffect(() => {
    void load(0)
  }, [load])

  return { entries, hasNext, status, loadMore: () => load(page + 1), retry: () => load(page) }
}
