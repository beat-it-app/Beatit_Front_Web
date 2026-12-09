import type { ReactNode } from 'react'
import { Icon } from '@/shared/ui/Icon'
import styles from './InfoItem.module.css'

interface InfoItemProps {
  label: string
  children: ReactNode
}

/** 앱의 _InfoItem. 세로줄 아이콘이 붙은 회색 라벨 아래에 내용을 둔다. */
export function InfoItem({ label, children }: InfoItemProps) {
  return (
    <section className={styles.item}>
      <h2 className={styles.label}>
        <Icon name="performance/lines" size={16} className={styles.lines} />
        {label}
      </h2>
      <div className={styles.content}>{children}</div>
    </section>
  )
}
