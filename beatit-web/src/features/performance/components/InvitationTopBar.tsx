import { ShareButton } from './ShareButton'
import styles from './InvitationTopBar.module.css'

export function InvitationTopBar() {
  return (
    <header className={styles.bar}>
      <ShareButton />
    </header>
  )
}
