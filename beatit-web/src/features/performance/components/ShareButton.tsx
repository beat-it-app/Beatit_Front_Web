import { Icon } from '@/shared/ui/Icon'
import styles from './ShareButton.module.css'

/** 앱 상단의 링크 공유 버튼. 기능은 아직 준비 중이라 모양만 둔다. */
export function ShareButton() {
  return (
    <button type="button" className={styles.share} aria-label="링크 공유 (준비 중)" title="링크 공유 (준비 중)">
      <Icon name="team/share" size={22} />
    </button>
  )
}
