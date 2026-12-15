import { useEffect, useState } from 'react'
import type { PerformanceInvitation } from '../types'
import { LAST_TICKET_INDEX, TicketCarousel } from './TicketCarousel'
import styles from './InvitationHero.module.css'

const ENTRANCE_DELAY_MS = 1000

/** 위 안내 문구 한 벌. "{lead} / {target(주황 강조)}{tail}" 두 줄로 보인다. */
interface Guide {
  lead: string
  target: string
  tail: string
}

/**
 * 지금 상태에 맞는 안내 문구를 고른다.
 * - 아직 한 번도 안 건드림: 터치 안내
 * - 1·2번 티켓: 오른쪽으로 넘기기 안내 (터치한 뒤에는 1번 티켓으로 돌아와도 이 문구)
 * - 3번 티켓: 셋리스트가 있으면 스크롤 안내, 없으면 아래 버튼 안내
 */
function getGuide({ hinting, faceIndex, hasSetlist }: { hinting: boolean; faceIndex: number; hasSetlist: boolean }): Guide {
  if (hinting) return { lead: '티켓을 터치해서', target: '모바일 초대장', tail: '을 확인해보세요!' }
  if (faceIndex === LAST_TICKET_INDEX) {
    return hasSetlist
      ? { lead: '아래로 스크롤하여', target: '공연 셋리스트', tail: '를 확인하세요.' }
      : { lead: '아래 버튼을 눌러', target: '공연 상세 설명', tail: '을 확인하세요.' }
  }
  return { lead: '티켓을 오른쪽으로 넘겨서', target: '공연 소개글', tail: '을 확인해보세요!' }
}

interface InvitationHeroProps {
  invitation: PerformanceInvitation
  faceIndex: number
  hinting: boolean
  hasSetlist: boolean
  onFaceChange: (index: number) => void
  onEntered: () => void
}

/** 안내 문구는 바로 보이고, 1초 뒤 티켓이 아래에서 올라온다. */
export function InvitationHero({
  invitation,
  faceIndex,
  hinting,
  hasSetlist,
  onFaceChange,
  onEntered,
}: InvitationHeroProps) {
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setEntered(true)
      onEntered()
    }, ENTRANCE_DELAY_MS)
    return () => clearTimeout(timer)
  }, [onEntered])

  const guide = getGuide({ hinting, faceIndex, hasSetlist })

  return (
    <section className={styles.hero}>
      <h1 className={styles.heading}>
        {guide.lead}
        <br />
        <strong>{guide.target}</strong>
        {guide.tail}
      </h1>
      <div className={`${styles.ticketArea} ${entered ? styles.entered : ''} ${entered && hinting ? styles.hint : ''}`}>
        <TicketCarousel invitation={invitation} onFaceChange={onFaceChange} />
      </div>
    </section>
  )
}
