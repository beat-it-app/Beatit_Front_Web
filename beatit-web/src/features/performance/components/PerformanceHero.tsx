import { formatDDay, formatShortDate } from '@/shared/lib/format'
import type { PerformanceDetail } from '../types'
import { PosterImage } from './PosterImage'
import styles from './PerformanceHero.module.css'

export function PerformanceHero({ performance }: { performance: PerformanceDetail }) {
  const dDay = formatDDay(performance.performanceDateTime)
  return (
    <section className={styles.hero}>
      <PosterImage
        src={performance.poster?.cdnUrl ?? null}
        alt={`${performance.title} 포스터`}
        className={styles.poster}
      />
      <p className={styles.date}>{formatShortDate(performance.performanceDateTime)}</p>
      <h1 className={styles.title}>{performance.title}</h1>
      {dDay && <span className={styles.dDay}>{dDay}</span>}
    </section>
  )
}
