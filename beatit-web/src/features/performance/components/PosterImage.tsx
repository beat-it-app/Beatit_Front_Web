import placeholderIcon from '@/assets/icons/performance/performance.svg'
import styles from './PosterImage.module.css'

interface PosterImageProps {
  src: string | null
  alt: string
  placeholderSize: number
  className?: string
}

/** 포스터가 없으면 앱처럼 performance.svg를 가운데에 둔다. */
export function PosterImage({ src, alt, placeholderSize, className = '' }: PosterImageProps) {
  if (src) return <img className={`${styles.image} ${className}`} src={src} alt={alt} />
  return (
    <div className={`${styles.placeholder} ${className}`} role="img" aria-label={alt}>
      <img src={placeholderIcon} alt="" width={placeholderSize} height={placeholderSize} />
    </div>
  )
}
