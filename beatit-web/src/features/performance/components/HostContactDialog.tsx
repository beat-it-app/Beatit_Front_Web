import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { copyText } from '@/shared/lib/clipboard'
import { Icon } from '@/shared/ui/Icon'
import { Toast } from '@/shared/ui/Toast'
import styles from './HostContactDialog.module.css'

const TOAST_DURATION_MS = 2000

/** 호스트 연락 수단. 앱처럼 링크가 있으면 링크, 없으면 연락처(전화번호)를 쓴다. */
export interface HostContact {
  type: 'link' | 'phone'
  value: string
}

interface HostContactDialogProps {
  hostName: string
  contact: HostContact
  open: boolean
  onClose: () => void
}

const toExternalUrl = (url: string) => (/^https?:\/\//.test(url) ? url : `https://${url}`)

/**
 * 앱의 "공연 호스트 정보" 팝업.
 * - 연락처: [연락처 복사]를 누르면 복사하고 닫은 뒤 토스트로 알린다.
 * - 링크: [링크로 이동]을 누르면 새 탭으로 연다.
 */
export function HostContactDialog({ hostName, contact, open, onClose }: HostContactDialogProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const isLink = contact.type === 'link'

  useEffect(() => {
    if (!toastMessage) return
    const timer = setTimeout(() => setToastMessage(null), TOAST_DURATION_MS)
    return () => clearTimeout(timer)
  }, [toastMessage])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  async function copyContact() {
    try {
      await copyText(contact.value)
      onClose()
      setToastMessage('연락처가 복사되었습니다.')
    } catch {
      setToastMessage('연락처를 복사하지 못했어요. 다시 시도해주세요.')
    }
  }

  return (
    <>
      {open &&
        createPortal(
          <div className={styles.overlay} onClick={onClose}>
            <div
              className={styles.dialog}
              role="dialog"
              aria-modal="true"
              aria-labelledby="host-dialog-title"
              onClick={(event) => event.stopPropagation()}
            >
              <h2 id="host-dialog-title" className={styles.title}>
                공연 호스트 정보
              </h2>
              <p className={styles.guide}>
                {isLink
                  ? '아래 링크를 클릭해서 호스트에게 공연을 문의하세요.'
                  : '아래 내용을 복사해서 호스트에게 공연을 문의하세요.'}
              </p>

              <div className={styles.box}>
                <p className={styles.host}>[{hostName}] 문의하기</p>
                <div className={styles.contactRow}>
                  <Icon name={isLink ? 'performance/link' : 'performance/call'} size={16} className={styles.contactIcon} />
                  {isLink ? (
                    <a className={styles.link} href={toExternalUrl(contact.value)} target="_blank" rel="noreferrer">
                      {contact.value}
                    </a>
                  ) : (
                    <span className={styles.phone}>{contact.value}</span>
                  )}
                </div>
              </div>

              {isLink ? (
                <a
                  className={`${styles.button} ${styles.primary}`}
                  href={toExternalUrl(contact.value)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="performance/link" size={20} />
                  링크로 이동
                </a>
              ) : (
                <button type="button" className={`${styles.button} ${styles.primary}`} onClick={copyContact}>
                  <Icon name="performance/copy" size={20} />
                  연락처 복사
                </button>
              )}
              <button type="button" className={`${styles.button} ${styles.secondary}`} onClick={onClose}>
                닫기
              </button>
            </div>
          </div>,
          document.body,
        )}
      <Toast message={toastMessage} />
    </>
  )
}
