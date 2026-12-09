import { useEffect, useState } from 'react'
import type { PerformanceInvitation } from '../types'
import { TicketCarousel } from './TicketCarousel'
import styles from './InvitationHero.module.css'

const ENTRANCE_DELAY_MS = 1000

interface InvitationHeroProps {
  invitation: PerformanceInvitation
  faceIndex: number
  hinting: boolean
  onFaceChange: (index: number) => void
  onEntered: () => void
}

/** 안내 문구는 바로 보이고, 1초 뒤 티켓이 아래에서 올라온다. */
export function InvitationHero({ invitation, faceIndex, hinting, onFaceChange, onEntered }: InvitationHeroProps) {
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setEntered(true)
      onEntered()
    }, ENTRANCE_DELAY_MS)
    return () => clearTimeout(timer)
  }, [onEntered])

  const isCover = faceIndex === 0

  return (
    <section className={styles.hero}>
      <h1 className={styles.heading}>
        {isCover ? '티켓을 터치해서' : '티켓을 오른쪽으로 넘겨서'}
        <br />
        <strong>{isCover ? '모바일 초대장' : '공연 소개글'}</strong>을 확인해보세요!
      </h1>
      <div className={`${styles.ticketArea} ${entered ? styles.entered : ''} ${entered && hinting ? styles.hint : ''}`}>
        <TicketCarousel invitation={invitation} onFaceChange={onFaceChange} />
      </div>
    </section>
  )
}
