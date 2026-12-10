import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import styles from './AlertDialog.module.css'

interface AlertDialogProps {
  /** null이면 닫힌 상태 */
  message: string | null
  onClose: () => void
  title?: string
  /** 이 시간(ms)이 지나면 저절로 닫힌다. 0이면 자동으로 닫지 않는다. */
  autoCloseMs?: number
}

/**
 * "Beat It 내용:" 확인 팝업. 확인 버튼, 바깥 배경 클릭, Esc 키, 또는 autoCloseMs가 지나면 닫힌다.
 * createPortal로 body 바로 아래에 그려서 부모의 position/overflow 영향을 받지 않게 한다.
 */
export function AlertDialog({ message, onClose, title = 'Beat It 내용:', autoCloseMs = 3000 }: AlertDialogProps) {
  const confirmRef = useRef<HTMLButtonElement>(null)
  const open = message !== null

  useEffect(() => {
    if (!open) return
    confirmRef.current?.focus() // 열리면 확인 버튼에 포커스 → Enter로도 닫힌다.

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    const timer = autoCloseMs > 0 ? setTimeout(onClose, autoCloseMs) : undefined

    // 정리 함수: 닫히거나 메시지가 바뀌면 이벤트와 타이머를 지운다.
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      clearTimeout(timer)
    }
  }, [open, message, autoCloseMs, onClose])

  if (!open) return null
  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.dialog}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-message"
        onClick={(event) => event.stopPropagation()} // 팝업 안쪽 클릭은 배경 클릭으로 치지 않는다.
      >
        <h2 id="alert-dialog-title" className={styles.title}>
          {title}
        </h2>
        <p id="alert-dialog-message" className={styles.message}>
          {message}
        </p>
        <div className={styles.actions}>
          <button ref={confirmRef} type="button" className={styles.confirm} onClick={onClose}>
            확인
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
