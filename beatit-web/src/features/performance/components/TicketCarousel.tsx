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

/** 티켓 가로:세로 비율(5:8). 크기 자체는 CSS(--ticket-h)가 정한다. */
const TICKET_RATIO = 5 / 8
/** 옆 티켓이 놓이는 간격: 티켓 너비의 82% */
const SPREAD_RATIO = 0.82
/** 옆 티켓이 내려앉는 높이: 기준 티켓 높이 440px에서 20px */
const STEP_DOWN_RATIO = 20 / 440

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
  const carouselRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ startX: number; moved: boolean } | null>(null)
  const ignoreNextClick = useRef(false)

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
    // 넘김 기준 거리도 지금 화면의 티켓 크기에서 계산한다.
    const ticketHeight = carouselRef.current?.offsetHeight ?? 0
    const spread = ticketHeight * TICKET_RATIO * SPREAD_RATIO
    if (Math.abs(distance) > spread * TURN_RATIO) select(selected + (distance < 0 ? 1 : -1))
  }

  return (
    <div
      ref={carouselRef}
      className={styles.carousel}
      onPointerDown={(event) => (drag.current = { startX: event.clientX, moved: false })}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => (drag.current = null)}
    >
      {FACES.map((face, index) => {
        const slot = fanned ? index - selected : 0
        const distance = Math.abs(slot)
        const angle = slot * FAN_ANGLE
        // 위치를 px 대신 "티켓 자기 크기의 %"로 계산한다. translate의 %는 요소 자신의 너비/높이 기준이라
        // 티켓이 커지든 작아지든 부채꼴 모양이 똑같이 유지된다.
        const cornerRise = Math.sin(Math.abs(angle)) * (TICKET_RATIO / 2) - (1 - Math.cos(angle))
        const offsetY = (distance * STEP_DOWN_RATIO + cornerRise) * 100
        return (
          <button
            key={face}
            type="button"
            className={styles.ticket}
            aria-label={`초대장 티켓 ${index + 1}`}
            style={{
              zIndex: FACES.length - Math.abs(index - selected),
              opacity: getTicketOpacity(slot),
              pointerEvents: distance > 1 || (!fanned && index !== 0) ? 'none' : 'auto',
              transform: `translate(${slot * SPREAD_RATIO * 100}%, ${offsetY}%) rotate(${angle}rad)`,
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
