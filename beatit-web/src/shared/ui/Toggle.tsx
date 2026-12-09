import type { ButtonHTMLAttributes } from 'react'
import styles from './Toggle.module.css'

interface ToggleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected: boolean
}

/** 앱의 AppToggle. 목록 필터처럼 하나를 고르는 둥근 버튼. */
export function Toggle({ selected, className = '', ...props }: ToggleProps) {
  const stateClass = selected ? styles.selected : ''
  return (
    <button type="button" aria-pressed={selected} className={`${styles.toggle} ${stateClass} ${className}`} {...props} />
  )
}
