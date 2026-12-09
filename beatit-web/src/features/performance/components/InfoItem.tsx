import type { ReactNode } from 'react'
import { Icon } from '@/shared/ui/Icon'
import styles from './InfoItem.module.css'

interface InfoItemProps {
  label: string
  children: ReactNode
}

export function InfoItem({ label, children }: InfoItemProps) {
  return (
    <section className={styles.item}>
      <h2 className={styles.label}>
        <Icon name="performance/lines" size={10} />
        {label}
      </h2>
      <div className={styles.content}>{children}</div>
    </section>
  )
}
