import { useRef, useState, type PointerEvent } from 'react'
import type { PerformanceInvitation } from '../types'
import { InvitationTicket, type TicketFace } from './InvitationTicket'
import styles from './TicketCarousel.module.css'

const FACES: TicketFace[] = ['cover', 'information', 'introduction']
const FAN_ANGLE = 0.25
const DRAG_THRESHOLD_PX = 8
const TURN_RATIO = 0.23
const NEXT_TICKET_OPACITY = 0.6
const MOVE_MS = 480
const FADE_MS = 240
const MOVE_EASING = 'cubic-bezier(0.215, 0.61, 0.355, 1)'

export const LAST_TICKET_INDEX = FACES.length - 1

interface TicketCarouselProps {
  invitation: PerformanceInvitation
  onFaceChange: (index: number) => void
}

function getTicketSize() {
  const height = Math.min(window.innerHeight * 0.5, 440)
  return { width: (height * 5) / 8, height }
}

/** 가운데는 원색, 오른쪽에서 기다리는 티켓은 흐리게, 그보다 먼 티켓은 숨긴다. */
function getTicketOpacity(slot: number) {
  if (Math.abs(slot) > 1) return 0
  return slot === 1 ? NEXT_TICKET_OPACITY : 1
}

/**
 * 앱의 PerformanceTicketCarousel. 처음에는 세 장이 포개져 있다가
 * 첫 터치에 2번 티켓을 가운데로 두고 부채꼴로 펼쳐진다.
 */
export function TicketCarousel({ invitation, onFaceChange }: TicketCarouselProps) {
  const [selected, setSelected] = useState(0)
  const [fanned, setFanned] = useState(false)
  const [delays, setDelays] = useState({ move: 0, fade: 0 })
  const [size] = useState(getTicketSize)
  const drag = useRef<{ startX: number; moved: boolean } | null>(null)
  const ignoreNextClick = useRef(false)

  const spread = size.width * 0.82

  function select(index: number) {
    const next = Math.min(Math.max(index, 0), FACES.length - 1)
    // 앞으로 넘길 땐 흐린 티켓이 먼저 원색이 된 뒤 움직이고, 뒤로 넘길 땐 다 움직인 뒤 흐려진다.
    setDelays({
      move: fanned && next > selected ? FADE_MS : 0,
      fade: fanned && next < selected ? MOVE_MS : 0,
    })
    setFanned(true)
    setSelected(next)
    onFaceChange(next)
  }

  function handleTicketClick(index: number) {
    if (ignoreNextClick.current) {
      ignoreNextClick.current = false
      return
    }
    if (!fanned) select(1)
    else if (index !== selected) select(index)
  }

  function handlePointerMove(event: PointerEvent) {
    const current = drag.current
    if (current && Math.abs(event.clientX - current.startX) > DRAG_THRESHOLD_PX) current.moved = true
  }

  function handlePointerUp(event: PointerEvent) {
    const current = drag.current
    drag.current = null
    if (!current?.moved) return
    ignoreNextClick.current = true
    if (!fanned) {
      select(1)
      return
    }
    const distance = event.clientX - current.startX
    if (Math.abs(distance) > spread * TURN_RATIO) select(selected + (distance < 0 ? 1 : -1))
  }

  return (
    <div
      className={styles.carousel}
      style={{ height: size.height }}
      onPointerDown={(event) => (drag.current = { startX: event.clientX, moved: false })}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => (drag.current = null)}
    >
      {FACES.map((face, index) => {
        const slot = fanned ? index - selected : 0
        const distance = Math.abs(slot)
        const angle = slot * FAN_ANGLE
        const cornerRise = Math.sin(Math.abs(angle)) * (size.width / 2) - (1 - Math.cos(angle)) * size.height
        const offsetY = distance * 20 + cornerRise
        return (
          <button
            key={face}
            type="button"
            className={styles.ticket}
            aria-label={`초대장 티켓 ${index + 1}`}
            style={{
              width: size.width,
              height: size.height,
              zIndex: FACES.length - Math.abs(index - selected),
              opacity: getTicketOpacity(slot),
              pointerEvents: distance > 1 || (!fanned && index !== 0) ? 'none' : 'auto',
              transform: `translate(${slot * spread}px, ${offsetY}px) rotate(${angle}rad)`,
              transition: `transform ${MOVE_MS}ms ${MOVE_EASING} ${delays.move}ms, opacity ${FADE_MS}ms ease ${delays.fade}ms`,
            }}
            onClick={() => handleTicketClick(index)}
          >
            <InvitationTicket invitation={invitation} face={face} />
          </button>
        )
      })}
    </div>
  )
}
