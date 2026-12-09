import { iconUrl } from '@/shared/lib/icons'
import styles from './Icon.module.css'

interface IconProps {
  /** assets/icons 아래 경로에서 .svg를 뺀 이름. 예: 'performance/play' */
  name: string
  size?: number
  className?: string
}

/** 한 가지 색 아이콘. 색은 글자색(color)을 따라간다. */
export function Icon({ name, size = 24, className = '' }: IconProps) {
  const url = iconUrl(name)
  if (!url) return null
  const mask = `url("${url}")`
  return (
    <span
      aria-hidden="true"
      className={`${styles.icon} ${className}`}
      style={{ width: size, height: size, maskImage: mask, WebkitMaskImage: mask }}
    />
  )
}
