import styles from './Spinner.module.css'

interface SpinnerProps {
  size?: number
  className?: string
}

/** 원형 프로그래스 스피너. 색은 글자색(color)을 따라간다. */
export function Spinner({ size = 40, className = '' }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label="불러오는 중"
      className={`${styles.spinner} ${className}`}
      style={{ width: size, height: size }}
    />
  )
}
