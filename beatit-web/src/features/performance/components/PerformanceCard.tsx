import { Link } from 'react-router-dom'
import { formatShortDate } from '@/shared/lib/format'
import type { PerformanceListEntry } from '../hooks/usePerformanceList'
import { PosterImage } from './PosterImage'
import styles from './PerformanceCard.module.css'

export function PerformanceCard({ entry }: { entry: PerformanceListEntry }) {
  return (
    <Link to={`/performances/${entry.performancePublicId}`} className={styles.card}>
      <PosterImage src={entry.posterImageUrl} alt={`${entry.title} 포스터`} className={styles.poster} />
      <div className={styles.info}>
        {entry.isPast && <span className={styles.pastBadge}>지난 공연</span>}
        <p className={styles.date}>{formatShortDate(entry.performanceDateTime)}</p>
        <p className={styles.title}>{entry.title}</p>
      </div>
    </Link>
  )
}
