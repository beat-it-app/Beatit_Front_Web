import { useCallback, useState } from 'react'
import { copyText } from '@/shared/lib/clipboard'
import { AlertDialog } from '@/shared/ui/AlertDialog'

interface ShareButtonProps {
  /** 복사할 주소의 경로. 예: '/performances' 또는 '/performances/abc' */
  path: string
  className?: string
}

/** "URL 복사" 버튼. path 주소를 클립보드에 복사하고 확인 팝업을 띄운다. 모양은 부모가 className으로 정한다. */
export function ShareButton({ path, className = '' }: ShareButtonProps) {
  const [dialogMessage, setDialogMessage] = useState<string | null>(null)

  // useCallback: 렌더링마다 새 함수가 만들어지지 않게 해서, AlertDialog의 타이머가 불필요하게 다시 시작되지 않게 한다.
  const closeDialog = useCallback(() => setDialogMessage(null), [])

  async function share() {
    try {
      await copyText(`${window.location.origin}${path}`)
      setDialogMessage('URL을 복사하였습니다.')
    } catch {
      setDialogMessage('URL을 복사하지 못했습니다. 다시 시도해주세요.')
    }
  }

  return (
    <>
      <button type="button" className={className} onClick={share}>
        URL 복사
      </button>
      <AlertDialog message={dialogMessage} onClose={closeDialog} />
    </>
  )
}
