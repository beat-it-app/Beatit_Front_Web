import { useEffect, useState } from 'react'
import searchIcon from '@/assets/icons/etc/search.svg'
import { Spinner } from '@/shared/ui/Spinner'
import { Toggle } from '@/shared/ui/Toggle'
import { PageLoading } from '../components/PageLoading'
import { PerformanceCard } from '../components/PerformanceCard'
import { TopActionBar } from '../components/TopActionBar'
import { usePerformanceList } from '../hooks/usePerformanceList'
import type { PerformanceFilter } from '../types'
import styles from './PerformanceListPage.module.css'

const SEARCH_DEBOUNCE_MS = 300

const FILTERS: { value: PerformanceFilter; label: string }[] = [
  { value: 'ALL', label: '전체 보기' },
  { value: 'UPCOMING', label: '진행 예정 공연' },
  { value: 'PAST', label: '지난 공연' },
]

export function PerformanceListPage() {
  const [filter, setFilter] = useState<PerformanceFilter>('ALL')
  const [keywordInput, setKeywordInput] = useState('')
  const [keyword, setKeyword] = useState('')
  const { entries, hasNext, status, loadMore, retry } = usePerformanceList(filter, keyword)
  // 첫 응답을 받기 전까지만 전체 로딩 화면을 보여준다. 필터·검색·더보기 때는 목록을 유지한다.
  const [settledOnce, setSettledOnce] = useState(false)
  if (!settledOnce && status !== 'loading') setSettledOnce(true)

  useEffect(() => {
    const timer = setTimeout(() => setKeyword(keywordInput.trim()), SEARCH_DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [keywordInput])

  if (!settledOnce) return <PageLoading placement="static" />

  return (
    <>
      <TopActionBar placement="static" />
      <div className={styles.page}>
        <form className={styles.search} role="search" onSubmit={(event) => event.preventDefault()}>
          <input
            value={keywordInput}
            onChange={(event) => setKeywordInput(event.target.value)}
            placeholder="검색어를 입력하세요."
            aria-label="공연 검색"
          />
          <button type="submit" aria-label="검색">
            <img src={searchIcon} alt="" width={24} height={24} />
          </button>
        </form>

        <div className={styles.filters}>
          {FILTERS.map(({ value, label }) => (
            <Toggle key={value} selected={filter === value} onClick={() => setFilter(value)}>
              {label}
            </Toggle>
          ))}
        </div>

        {status === 'error' && (
          <div className={styles.message}>
            <p className={styles.error}>공연 목록을 불러오지 못했습니다.</p>
            <button type="button" className={styles.retry} onClick={retry}>
              다시 시도
            </button>
          </div>
        )}
        {status === 'ready' && entries.length === 0 && <p className={styles.message}>조건에 맞는 공연이 없습니다.</p>}

        <div className={styles.grid}>
          {entries.map((entry) => (
            <PerformanceCard key={entry.performancePublicId} entry={entry} showPastLabel={filter === 'ALL'} />
          ))}
        </div>

        {status === 'loading' && (
          <div className={styles.message}>
            <Spinner size={28} />
          </div>
        )}
        {status === 'ready' && hasNext && (
          <button type="button" className={styles.more} onClick={loadMore}>
            더보기
          </button>
        )}
      </div>
    </>
  )
}
