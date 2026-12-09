import type { ButtonHTMLAttributes } from 'react'
import styles from './Chip.module.css'

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected: boolean
}

export function Chip({ selected, className = '', ...props }: ChipProps) {
  const stateClass = selected ? styles.selected : ''
  return <button type="button" className={`${styles.chip} ${stateClass} ${className}`} {...props} />
}
