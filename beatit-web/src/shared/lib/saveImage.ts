import { toPng } from 'html-to-image'

const isIgnored = (node: Node) => !(node instanceof HTMLElement && node.dataset.captureIgnore)

export async function saveAsImage(node: HTMLElement, fileName: string): Promise<void> {
  const dataUrl = await toPng(node, { pixelRatio: 2, cacheBust: true, filter: isIgnored })
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = `${fileName}.png`
  link.click()
}
