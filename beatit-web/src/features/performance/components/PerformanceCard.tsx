import { Link } from 'react-router-dom'
import { formatShortDate } from '@/shared/lib/format'
import type { PerformanceListEntry } from '../hooks/usePerformanceList'
import { PosterImage } from './PosterImage'
import styles from './PerformanceCard.module.css'

interface PerformanceCardProps {
  entry: PerformanceListEntry
  showPastLabel: boolean
}

/** 앱의 PerformanceItem. 포스터는 165:210 비율을 유지한다. */
export function PerformanceCard({ entry, showPastLabel }: PerformanceCardProps) {
  const isPastLabelVisible = showPastLabel && entry.isPast
  return (
    <Link to={`/performances/${entry.performancePublicId}`} className={styles.card}>
      <div className={styles.posterFrame}>
        <PosterImage
          src={entry.posterImageUrl}
          alt={`${entry.title} 포스터`}
          placeholderSize={48}
          className={`${styles.poster} ${isPastLabelVisible ? styles.dimmed : ''}`}
        />
        {isPastLabelVisible && <span className={styles.pastLabel}>지난 공연</span>}
      </div>
      <p className={styles.date}>{formatShortDate(entry.performanceDateTime)}</p>
      <p className={styles.title}>{entry.title}</p>
    </Link>
  )
}
