import styles from './Tabs.module.css'

interface TabsProps {
  labels: string[]
  selectedIndex: number
  onChange: (index: number) => void
}

export function Tabs({ labels, selectedIndex, onChange }: TabsProps) {
  return (
    <div className={styles.tabs} role="tablist">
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
    </div>
  )
}
