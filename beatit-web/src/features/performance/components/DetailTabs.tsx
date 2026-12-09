import type { CSSProperties } from 'react'
import styles from './DetailTabs.module.css'

interface DetailTabsProps {
  labels: string[]
  selectedIndex: number
  onChange: (index: number) => void
}

/** 앱의 _PerformanceDetailTabBar. 높이 58 + 인디케이터 2, 탭 사이 6px. */
export function DetailTabs({ labels, selectedIndex, onChange }: DetailTabsProps) {
  return (
    <div className={styles.tabs} role="tablist" style={{ '--tab-count': labels.length } as CSSProperties}>
      {labels.map((label, index) => (
        <button
          key={label}
          type="button"
          role="tab"
          aria-selected={index === selectedIndex}
          className={`${styles.tab} ${index === selectedIndex ? styles.active : ''}`}
          onClick={() => onChange(index)}
        >
          {label}
        </button>
      ))}
      <span className={styles.indicator} style={{ '--tab-index': selectedIndex } as CSSProperties} />
    </div>
  )
}
