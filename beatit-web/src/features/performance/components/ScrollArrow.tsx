import arrows from '@/assets/icons/performance/arrows.svg'
import styles from './ScrollArrow.module.css'

interface ScrollArrowProps {
  hasSetlist: boolean
  expanded: boolean
  pulsing: boolean
  onClick: () => void
}

/** 화면 위쪽에 붙어 다니며 셋리스트로 내려가거나 맨 위로 올라가는 화살표. */
export function ScrollArrow({ hasSetlist, expanded, pulsing, onClick }: ScrollArrowProps) {
  const downLabel = hasSetlist ? '공연 셋리스트 보기' : '아래로 내려가기'
  const label = expanded ? '초대장 맨 위로' : downLabel
  return (
    <div className={styles.bar}>
      <button type="button" className={styles.button} aria-label={label} title={label} onClick={onClick}>
        <img className={`${styles.arrow} ${expanded ? styles.flipped : ''} ${pulsing ? styles.hint : ''}`} src={arrows} alt="" />
      </button>
    </div>
  )
}
