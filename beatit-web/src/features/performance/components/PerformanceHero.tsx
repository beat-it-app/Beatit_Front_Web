import { formatDDay, formatShortDate } from '@/shared/lib/format'
import type { PerformanceDetail } from '../types'
import { PosterImage } from './PosterImage'
import styles from './PerformanceHero.module.css'

/** 앱의 PerformanceHero. 포스터를 흐리게 깐 배경 위에 포스터, 날짜, 제목, D-Day를 둔다. */
export function PerformanceHero({ performance }: { performance: PerformanceDetail }) {
  const posterUrl = performance.poster?.cdnUrl ?? null
  const dDay = formatDDay(performance.bookingDeadline ?? performance.performanceDateTime)

  return (
    <section className={styles.hero}>
      {posterUrl && <img className={styles.backdrop} src={posterUrl} alt="" />}
      <div className={styles.content}>
        <PosterImage
          src={posterUrl}
          alt={`${performance.title} 포스터`}
          placeholderSize={60}
          className={styles.poster}
        />
        <p className={styles.date}>{formatShortDate(performance.performanceDateTime)}</p>
        <h1 className={styles.title}>{performance.title}</h1>
        <span className={styles.dDay}>{dDay}</span>
      </div>
    </section>
  )
}
