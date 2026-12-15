import { toBlob, toPng } from 'html-to-image'

const isIgnored = (node: Node) => !(node instanceof HTMLElement && node.dataset.captureIgnore)
const CAPTURE_OPTIONS = { pixelRatio: 2, cacheBust: true, filter: isIgnored }

export async function saveAsImage(node: HTMLElement, fileName: string): Promise<void> {
  const dataUrl = await toPng(node, CAPTURE_OPTIONS)
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = `${fileName}.png`
  link.click()
}

export async function createImageFile(node: HTMLElement, fileName: string): Promise<File> {
  const blob = await toBlob(node, CAPTURE_OPTIONS)
  if (!blob) throw new Error('이미지를 만들지 못했어요.')
  return new File([blob], `${fileName}.png`, { type: 'image/png' })
}

/** iPadOS는 자신을 Mac이라고 알리므로 터치 지원 여부까지 함께 본다. */
function isIOS(): boolean {
  const { userAgent, maxTouchPoints } = navigator
  return /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1)
}

/**
 * 여러 장을 공유 시트로 한 번에 저장해야 하는 환경인지.
 * iOS는 다운로드를 연달아 실행하면 첫 장만 받아지므로 공유 시트의 "이미지 저장"을 쓴다.
 */
export function needsShareToSaveImages(): boolean {
  if (!isIOS() || typeof navigator.canShare !== 'function') return false
  return navigator.canShare({ files: [new File(['0'], 'image.png', { type: 'image/png' })] })
}

/**
 * 이미지 여러 장을 공유 시트 하나로 띄운다.
 * 버튼을 누른 지 오래되면 브라우저가 시트를 막는데, 이때 'blocked'를 돌려준다. 다시 누르면 열린다.
 */
export async function shareImages(files: File[]): Promise<'done' | 'blocked'> {
  try {
    await navigator.share({ files })
    return 'done'
  } catch (error) {
    const name = error instanceof DOMException ? error.name : ''
    if (name === 'NotAllowedError') return 'blocked'
    // AbortError: 사용자가 시트를 닫음, InvalidStateError: 시트가 이미 떠 있음
    if (name === 'AbortError' || name === 'InvalidStateError') return 'done'
    throw error
  }
}
