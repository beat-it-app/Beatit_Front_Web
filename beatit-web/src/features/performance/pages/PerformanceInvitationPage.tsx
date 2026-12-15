import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createImageFile, needsShareToSaveImages, saveAsImage, shareImages } from '@/shared/lib/saveImage'
import { useScrollLock } from '@/shared/hooks/useScrollLock'
import { isSmoothScrolling, smoothScrollTo } from '@/shared/lib/smoothScroll'
import { StateMessage } from '@/shared/ui/StateMessage'
import { Toast } from '@/shared/ui/Toast'
import { InvitationActions, type InvitationActionsStatus } from '../components/InvitationActions'
import { InvitationExport } from '../components/InvitationExport'
import { InvitationHero } from '../components/InvitationHero'
import { PageLoading } from '../components/PageLoading'
import { ScrollArrow } from '../components/ScrollArrow'
import { TopActionBar } from '../components/TopActionBar'
import { LAST_TICKET_INDEX } from '../components/TicketCarousel'
import { SetlistSection } from '../components/SetlistSection'
import { SetlistExport } from '../components/SetlistExport'
import { usePerformanceInvitation } from '../hooks/usePerformanceInvitation'
import { getTeamLabel } from '../lib/teamLabel'
import type { PerformanceInvitation, SetlistTeam } from '../types'
import styles from './PerformanceInvitationPage.module.css'

const EXPAND_SCROLL_RATIO = 0.65
const TOAST_DURATION_MS = 3000

export function PerformanceInvitationPage() {
  const { publicId = '' } = useParams()
  const { state, retry } = usePerformanceInvitation(publicId)

  if (state.status === 'loading') return <PageLoading placement="sticky" />
  if (state.status === 'error') return <StateMessage state={state} onRetry={retry} />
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
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const setlistFilesRef = useRef<Promise<File[]> | null>(null)

  const setlist = invitation.setlist ?? []
  const teamsWithSongs = setlist.filter((team) => team.musics.length > 0)
  const hasSetlist = teamsWithSongs.length > 0

  const handleEntered = useCallback(() => setEntered(true), [])
  const onLastTicket = faceIndex === LAST_TICKET_INDEX
  const hinting = entered && !touched

  function handleFaceChange(index: number) {
    setFaceIndex(index)
    setTouched(true)
  }

  // 초기 화면과 1·2번 티켓에서는 맨 위로 올린 뒤 스크롤을 막는다. 3번 티켓에서만 아래로 내려볼 수 있다.
  useScrollLock(!onLastTicket)
  useEffect(() => {
    if (!onLastTicket) smoothScrollTo(0)
  }, [onLastTicket])

  useEffect(() => {
    function syncArrowWithScroll() {
      // 카카오톡 인앱 브라우저처럼 스크롤 잠금이 안 먹는 환경 대비:
      // 3번 티켓 전에는 화살표를 항상 아래 방향으로 두고, 스크롤이 내려가면 맨 위로 되돌린다.
      if (!onLastTicket) {
        setExpanded(false)
        if (window.scrollY > 0 && !isSmoothScrolling()) window.scrollTo(0, 0)
        return
      }
      const heroHeight = heroRef.current?.offsetHeight ?? 0
      setExpanded(window.scrollY >= heroHeight * EXPAND_SCROLL_RATIO)
    }
    window.addEventListener('scroll', syncArrowWithScroll, { passive: true })
    return () => window.removeEventListener('scroll', syncArrowWithScroll)
  }, [onLastTicket])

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

  /** 팀별 셋리스트 이미지를 한 번만 만들어 두고 다시 쓴다. 실패하면 다음에 새로 만든다. */
  function prepareSetlistFiles(): Promise<File[]> {
    setlistFilesRef.current ??= createSetlistFiles().catch((error: unknown) => {
      setlistFilesRef.current = null
      throw error
    })
    return setlistFilesRef.current
  }

  async function createSetlistFiles(): Promise<File[]> {
    const files: File[] = []
    for (const [index, team] of teamsWithSongs.entries()) {
      const node = setlistExportRefs.current[index]
      if (node) files.push(await createImageFile(node, getSetlistFileName(team, index)))
    }
    return files
  }

  const getSetlistFileName = (team: SetlistTeam, index: number) =>
    `${invitation.title}-${getTeamLabel(team, index)}-셋리스트`

  // 공유 시트는 버튼을 누른 직후에만 열 수 있어서, 버튼이 켜질 때 이미지를 미리 만들어 둔다.
  const sharesSetlist = teamsWithSongs.length > 1 && needsShareToSaveImages()
  const prepareSetlistFilesEvent = useEffectEvent(() => {
    prepareSetlistFiles().catch(() => {}) // 실패 안내는 버튼을 눌렀을 때 한다.
  })
  useEffect(() => {
    if (sharesSetlist && expanded) prepareSetlistFilesEvent()
  }, [sharesSetlist, expanded])

  useEffect(() => {
    if (!toastMessage) return
    const timer = setTimeout(() => setToastMessage(null), TOAST_DURATION_MS)
    return () => clearTimeout(timer)
  }, [toastMessage])

  const saveSetlist = () =>
    save(async () => {
      if (sharesSetlist) {
        const result = await shareImages(await prepareSetlistFiles())
        if (result === 'blocked') setToastMessage('이미지가 준비됐어요. 버튼을 한 번 더 눌러주세요.')
        return
      }
      for (const [index, team] of teamsWithSongs.entries()) {
        const node = setlistExportRefs.current[index]
        if (node) await saveAsImage(node, getSetlistFileName(team, index))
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
          hasSetlist={hasSetlist}
          onFaceChange={handleFaceChange}
          onEntered={handleEntered}
        />
      </div>
      <ScrollArrow hasSetlist={hasSetlist} expanded={expanded} pulsing={hinting} onClick={toggleScroll} />
      <InvitationActions
        status={actionsStatus}
        hasSetlist={hasSetlist}
        onSaveInvitation={saveInvitation}
        onSaveSetlist={saveSetlist}
        onViewDetails={() => navigate(`/performances/${publicId}`)}
      />
      {saveError && <p className={styles.error}>{saveError}</p>}
      <Toast message={toastMessage} />
      {/* 공개된 곡이 하나도 없으면 섹션을 그리지 않아 버튼 바로 아래에 푸터가 온다. */}
      {hasSetlist && <SetlistSection setlist={setlist} />}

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
