const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

let frameId = 0

/** 브라우저 기본 smooth 스크롤은 너무 빨라서, 앱과 같은 곡선으로 천천히 움직인다. */
export function smoothScrollTo(top: number, duration = 800) {
  cancelAnimationFrame(frameId)
  const start = window.scrollY
  const distance = top - start
  const startTime = performance.now()

  function step(now: number) {
    const progress = Math.min((now - startTime) / duration, 1)
    window.scrollTo(0, start + distance * easeInOutCubic(progress))
    if (progress < 1) frameId = requestAnimationFrame(step)
  }
  frameId = requestAnimationFrame(step)
}
