import { useState, type FormEvent } from 'react'
import { Chip } from '@/shared/ui/Chip'
import { PerformanceCard } from '../components/PerformanceCard'
import { usePerformanceList } from '../hooks/usePerformanceList'
import type { PerformanceFilter } from '../types'
import styles from './PerformanceListPage.module.css'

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

  function handleSearch(event: FormEvent) {
    event.preventDefault()
    setKeyword(keywordInput.trim())
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>공연</h1>

      <form className={styles.search} onSubmit={handleSearch}>
        <input
          value={keywordInput}
          onChange={(event) => setKeywordInput(event.target.value)}
          placeholder="공연 제목을 검색해보세요"
          aria-label="공연 검색"
        />
      </form>

      <div className={styles.filters}>
        {FILTERS.map(({ value, label }) => (
          <Chip key={value} selected={filter === value} onClick={() => setFilter(value)}>
            {label}
          </Chip>
        ))}
      </div>

      {status === 'error' && (
        <p className={styles.message}>
          공연 목록을 불러오지 못했어요.{' '}
          <button type="button" onClick={retry}>
            다시 시도
          </button>
        </p>
      )}
      {status === 'ready' && entries.length === 0 && <p className={styles.message}>공연이 없어요.</p>}

      <div className={styles.grid}>
        {entries.map((entry) => (
          <PerformanceCard key={entry.performancePublicId} entry={entry} />
        ))}
      </div>

      {status === 'loading' && <p className={styles.message}>불러오는 중이에요...</p>}
      {status === 'ready' && hasNext && (
        <button type="button" className={styles.more} onClick={loadMore}>
          더보기
        </button>
      )}
    </div>
  )
}
