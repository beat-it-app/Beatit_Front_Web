import { useCallback, useEffect, useState } from 'react'
import { copyText } from '@/shared/lib/clipboard'
import { AlertDialog } from '@/shared/ui/AlertDialog'
import { Icon } from '@/shared/ui/Icon'
import { Toast } from '@/shared/ui/Toast'

const TOAST_DURATION_MS = 2000

interface ShareButtonProps {
  /** 공유할 주소의 경로. 예: '/performances' 또는 '/performances/abc' */
  path: string
  className?: string
}

/** 손가락으로 누르는 기기(휴대폰·태블릿)인지. 마우스가 있는 PC는 false. */
function isTouchDevice(): boolean {
  return window.matchMedia('(hover: none) and (pointer: coarse)').matches
}

/**
 * 링크 공유 아이콘 버튼. 모양은 부모가 className으로 정한다.
 * - 모바일: 기기 공유 시트(navigator.share)를 띄운다. 지원하지 않으면 링크 복사 후 토스트.
 * - PC: 링크 복사 후 확인 팝업.
 */
export function ShareButton({ path, className = '' }: ShareButtonProps) {
  const [dialogMessage, setDialogMessage] = useState<string | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // useCallback: 렌더링마다 새 함수가 만들어지지 않게 해서, AlertDialog의 타이머가 불필요하게 다시 시작되지 않게 한다.
  const closeDialog = useCallback(() => setDialogMessage(null), [])

  // 토스트는 잠깐 보였다가 저절로 사라진다.
  useEffect(() => {
    if (!toastMessage) return
    const timer = setTimeout(() => setToastMessage(null), TOAST_DURATION_MS)
    return () => clearTimeout(timer)
  }, [toastMessage])

  async function share() {
    const url = `${window.location.origin}${path}`
    const mobile = isTouchDevice()

    if (mobile && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: document.title, url })
        return
      } catch (error) {
        // 사용자가 공유 시트를 닫은 경우(AbortError)는 아무것도 하지 않는다. 그 밖의 실패는 복사로 대체한다.
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }

    const notify = mobile ? setToastMessage : setDialogMessage
    try {
      await copyText(url)
      notify('링크를 복사했어요.')
    } catch {
      notify('링크를 복사하지 못했어요. 다시 시도해주세요.')
    }
  }

  return (
    <>
      <button type="button" className={className} onClick={share} aria-label="링크 공유">
        <Icon name="performance/link" size={24} />
      </button>
      <AlertDialog message={dialogMessage} onClose={closeDialog} />
      <Toast message={toastMessage} />
    </>
  )
}
