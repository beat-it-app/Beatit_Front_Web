import { useEffect } from 'react'

/** 화면 스크롤을 막을 때 touchmove 기본 동작(스크롤)을 취소한다. */
const preventTouchScroll = (event: TouchEvent) => event.preventDefault()

/**
 * active가 true인 동안 페이지 스크롤을 막는다.
 * iOS Safari는 html에 overflow: hidden만 걸면 터치 스크롤이 그대로 되므로
 * body까지 잠그고, touchmove 기본 동작도 취소한다.
 * (포인터 이벤트는 계속 들어오므로 티켓 좌우 넘기기는 그대로 동작한다.)
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    const targets = [document.documentElement, document.body]
    const previous = targets.map((element) => ({
      overflow: element.style.overflow,
      overscroll: element.style.overscrollBehavior,
    }))
    for (const element of targets) {
      element.style.overflow = 'hidden'
      element.style.overscrollBehavior = 'none'
    }
    // passive: false여야 preventDefault가 먹는다.
    document.addEventListener('touchmove', preventTouchScroll, { passive: false })

    return () => {
      targets.forEach((element, index) => {
        element.style.overflow = previous[index].overflow
        element.style.overscrollBehavior = previous[index].overscroll
      })
      document.removeEventListener('touchmove', preventTouchScroll)
    }
  }, [active])
}
