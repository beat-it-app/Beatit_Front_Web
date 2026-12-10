/**
 * 글자를 클립보드에 복사한다.
 * navigator.clipboard는 https(또는 localhost)에서만 동작하므로,
 * 휴대폰에서 http://192.168.x.x 로 테스트할 때를 위해 예전 방식(execCommand)으로 한 번 더 시도한다.
 */
export async function copyText(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text)
    return
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  const ok = document.execCommand('copy')
  textarea.remove()
  if (!ok) throw new Error('copy failed')
}
