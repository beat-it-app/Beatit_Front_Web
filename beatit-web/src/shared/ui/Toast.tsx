import { createPortal } from 'react-dom'
import styles from './Toast.module.css'

interface ToastProps {
  message: string | null
}

/**
 * message가 있을 때만 보이는 짧은 알림.
 * createPortal로 body 바로 아래에 그려서, 부모의 position/overflow 영향을 받지 않게 한다.
 */
export function Toast({ message }: ToastProps) {
  if (!message) return null
  return createPortal(
    <div className={styles.toast} role="status" aria-live="polite">
      {message}
    </div>,
    document.body,
  )
}
