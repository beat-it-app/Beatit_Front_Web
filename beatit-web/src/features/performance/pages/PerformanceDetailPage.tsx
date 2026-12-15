import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { formatFullDateTime } from '@/shared/lib/format'
import { StateMessage } from '@/shared/ui/StateMessage'
import { DetailTabs } from '../components/DetailTabs'
import { HostContactDialog, type HostContact } from '../components/HostContactDialog'
import { InfoItem } from '../components/InfoItem'
import { InfoLink } from '../components/InfoLink'
import { PageLoading } from '../components/PageLoading'
import { PerformanceHero } from '../components/PerformanceHero'
import { TopActionBar } from '../components/TopActionBar'
import { usePerformanceDetail } from '../hooks/usePerformanceDetail'
import { formatTicketInfo } from '../lib/ticketInfo'
import type { PerformanceDetail } from '../types'
import styles from './PerformanceDetailPage.module.css'

const TAB_LABELS = ['공연 정보', '상세 정보']

export function PerformanceDetailPage() {
  const { publicId = '' } = useParams()
  const { state, retry } = usePerformanceDetail(publicId)

  if (state.status === 'loading') return <PageLoading placement="overlay" />
  if (state.status === 'error') return <StateMessage state={state} onRetry={retry} />
  return <PerformanceDetailView performance={state.data} />
}

function PerformanceDetailView({ performance }: { performance: PerformanceDetail }) {
  const [tabIndex, setTabIndex] = useState(0)

  return (
    <div className={styles.page}>
      <TopActionBar placement="overlay" />
      <PerformanceHero performance={performance} />
      <DetailTabs labels={TAB_LABELS} selectedIndex={tabIndex} onChange={setTabIndex} />
      <div className={styles.body}>
        {tabIndex === 0 ? <InfoTab performance={performance} /> : <DetailTab performance={performance} />}
      </div>
    </div>
  )
}

const toExternalUrl = (url: string) => (/^https?:\/\//.test(url) ? url : `https://${url}`)

/** 앱과 같은 규칙: 호스트 링크가 있으면 링크, 없으면 연락처(전화번호)를 보여준다. */
function getHostContact({ hostLink, hostContact }: PerformanceDetail): HostContact | null {
  if (hostLink?.trim()) return { type: 'link', value: hostLink.trim() }
  if (hostContact?.trim()) return { type: 'phone', value: hostContact.trim() }
  return null
}

function InfoTab({ performance }: { performance: PerformanceDetail }) {
  const placeName = performance.location?.locationName ?? performance.placeName
  const mapUrl = performance.location?.mapUrl
  const bookingLink = performance.bookingLink?.trim()
  const hostContact = getHostContact(performance)
  const [hostDialogOpen, setHostDialogOpen] = useState(false)

  return (
    <>
      {performance.teamName && <InfoItem label="공연 팀">{performance.teamName}</InfoItem>}
      <InfoItem label="공연 소개">{performance.description?.trim() || '등록된 공연 소개가 없습니다.'}</InfoItem>
      <InfoItem label="공연 시간">{formatFullDateTime(performance.performanceDateTime)}</InfoItem>
      {placeName && (
        <InfoItem label="공연 장소">
          <div className={styles.inlineRow}>
            <span className={styles.emphasis}>{placeName}</span>
            {mapUrl && (
              <span className={styles.mapLink}>
                <InfoLink href={mapUrl} withToggleIcon>
                  지도보기
                </InfoLink>
              </span>
            )}
          </div>
        </InfoItem>
      )}
      {performance.prices.length > 0 && <InfoItem label="티켓 정보">{formatTicketInfo(performance.prices)}</InfoItem>}
      {bookingLink && (
        <InfoItem label="예매 링크">
          <InfoLink href={toExternalUrl(bookingLink)}>{bookingLink}</InfoLink>
        </InfoItem>
      )}
      {performance.hostName.trim() && (
        <InfoItem label="호스트">
          <div className={styles.inlineRow}>
            <span className={styles.host}>{performance.hostName}</span>
            {hostContact && (
              <>
                <button type="button" className={styles.inquiry} onClick={() => setHostDialogOpen(true)}>
                  문의하기
                </button>
                <HostContactDialog
                  hostName={performance.hostName}
                  contact={hostContact}
                  open={hostDialogOpen}
                  onClose={() => setHostDialogOpen(false)}
                />
              </>
            )}
          </div>
        </InfoItem>
      )}
    </>
  )
}

function DetailTab({ performance }: { performance: PerformanceDetail }) {
  const detailInfo = performance.detailInfo?.trim()
  if (!detailInfo && performance.detailImages.length === 0) {
    return <p className={styles.empty}>등록된 상세 정보가 없습니다.</p>
  }

  return (
    <>
      {performance.detailImages.map((image) => (
        <img key={image.fileId} className={styles.detailImage} src={image.cdnUrl} alt={image.originalFileName} />
      ))}
      {detailInfo && <p className={styles.detailText}>{detailInfo}</p>}
    </>
  )
}
