import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { saveAsImage } from '@/shared/lib/saveImage'
import { smoothScrollTo } from '@/shared/lib/smoothScroll'
import { StateMessage } from '@/shared/ui/StateMessage'
import { InvitationActions, type InvitationActionsStatus } from '../components/InvitationActions'
import { InvitationExport } from '../components/InvitationExport'
import { InvitationHero } from '../components/InvitationHero'
import { ScrollArrow } from '../components/ScrollArrow'
import { TopActionBar } from '../components/TopActionBar'
import { LAST_TICKET_INDEX } from '../components/TicketCarousel'
import { SetlistSection } from '../components/SetlistSection'
import { SetlistExport } from '../components/SetlistExport'
import { usePerformanceInvitation } from '../hooks/usePerformanceInvitation'
import { getTeamLabel } from '../lib/teamLabel'
import type { PerformanceInvitation } from '../types'
import styles from './PerformanceInvitationPage.module.css'

const EXPAND_SCROLL_RATIO = 0.65

export function PerformanceInvitationPage() {
  const { publicId = '' } = useParams()
  const { state, retry } = usePerformanceInvitation(publicId)

  if (state.status !== 'success') return <StateMessage state={state} onRetry={retry} />
  return <InvitationView publicId={publicId} invitation={state.data} />
}

interface InvitationViewProps {
  publicId: string
  invitation: PerformanceInvitation
}

function InvitationView({ publicId, invitation }: InvitationViewProps) {
  const navigate = useNavigate()
  const heroRef = useRef<HTMLDivElement>(null)
  const invitationExportRef = useRef<HTMLDivElement>(null)
  const setlistExportRefs = useRef<(HTMLDivElement | null)[]>([])
  const [entered, setEntered] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [faceIndex, setFaceIndex] = useState(0)
  const [touched, setTouched] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const setlist = invitation.setlist ?? []
  const teamsWithSongs = setlist.filter((team) => team.musics.length > 0)

  const handleEntered = useCallback(() => setEntered(true), [])
  const onLastTicket = faceIndex === LAST_TICKET_INDEX
  const hinting = entered && !touched

  function handleFaceChange(index: number) {
    setFaceIndex(index)
    setTouched(true)
  }

  useEffect(() => {
    if (onLastTicket) return
    smoothScrollTo(0)
    const root = document.documentElement
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = ''
    }
  }, [onLastTicket])

  useEffect(() => {
    function syncArrowWithScroll() {
      const heroHeight = heroRef.current?.offsetHeight ?? 0
      setExpanded(window.scrollY >= heroHeight * EXPAND_SCROLL_RATIO)
    }
    window.addEventListener('scroll', syncArrowWithScroll, { passive: true })
    return () => window.removeEventListener('scroll', syncArrowWithScroll)
  }, [])

  function toggleScroll() {
    if (!entered || !onLastTicket) return
    smoothScrollTo(expanded ? 0 : (heroRef.current?.offsetHeight ?? 0))
  }

  async function save(task: () => Promise<void>) {
    setSaveError(null)
    try {
      await task()
    } catch {
      setSaveError('이미지를 저장하지 못했어요. 잠시 후 다시 시도해주세요.')
    }
  }

  const saveInvitation = () =>
    save(async () => {
      if (invitationExportRef.current) {
        await saveAsImage(invitationExportRef.current, `${invitation.title}-초대장`)
      }
    })

  const saveSetlist = () =>
    save(async () => {
      for (const [index, team] of teamsWithSongs.entries()) {
        const node = setlistExportRefs.current[index]
        if (node) await saveAsImage(node, `${invitation.title}-${getTeamLabel(team, index)}-셋리스트`)
      }
    })

  let actionsStatus: InvitationActionsStatus = 'hidden'
  if (onLastTicket) actionsStatus = expanded ? 'active' : 'inactive'

  return (
    <div className={styles.page}>
      <TopActionBar placement="sticky" />
      <div ref={heroRef}>
        <InvitationHero
          invitation={invitation}
          faceIndex={faceIndex}
          hinting={!touched}
          onFaceChange={handleFaceChange}
          onEntered={handleEntered}
        />
      </div>
      <ScrollArrow expanded={expanded} pulsing={hinting} onClick={toggleScroll} />
      <InvitationActions
        status={actionsStatus}
        hasSetlist={teamsWithSongs.length > 0}
        onSaveInvitation={saveInvitation}
        onSaveSetlist={saveSetlist}
        onViewDetails={() => navigate(`/performances/${publicId}`)}
      />
      {saveError && <p className={styles.error}>{saveError}</p>}
      <SetlistSection setlist={setlist} />

      <div className={styles.exports} aria-hidden="true">
        <InvitationExport invitation={invitation} captureRef={invitationExportRef} />
        {teamsWithSongs.map((team, index) => (
          <SetlistExport
            key={index}
            ref={(node) => {
              setlistExportRefs.current[index] = node
            }}
            team={team}
            teamLabel={getTeamLabel(team, index)}
          />
        ))}
      </div>
    </div>
  )
}
