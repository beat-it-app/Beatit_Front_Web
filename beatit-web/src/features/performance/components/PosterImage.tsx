import styles from './PosterImage.module.css'

interface PosterImageProps {
  src: string | null
  alt: string
  className?: string
}

export function PosterImage({ src, alt, className = '' }: PosterImageProps) {
  if (!src) return <div className={`${styles.placeholder} ${className}`} role="img" aria-label={alt} />
  return <img className={`${styles.image} ${className}`} src={src} alt={alt} />
}
