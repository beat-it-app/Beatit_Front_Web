import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { formatFullDateTime } from '@/shared/lib/format'
import { StateMessage } from '@/shared/ui/StateMessage'
import { BackButton } from '../components/BackButton'
import { DetailTabs } from '../components/DetailTabs'
import { InfoItem } from '../components/InfoItem'
import { InfoLink } from '../components/InfoLink'
import { PerformanceHero } from '../components/PerformanceHero'
import { ShareButton } from '../components/ShareButton'
import { usePerformanceDetail } from '../hooks/usePerformanceDetail'
import { formatTicketInfo } from '../lib/ticketInfo'
import type { PerformanceDetail } from '../types'
import styles from './PerformanceDetailPage.module.css'

const TAB_LABELS = ['공연 정보', '상세 정보']

export function PerformanceDetailPage() {
  const { publicId = '' } = useParams()
  const { state, retry } = usePerformanceDetail(publicId)

  if (state.status !== 'success') return <StateMessage state={state} onRetry={retry} />
  return <PerformanceDetailView performance={state.data} />
}

function PerformanceDetailView({ performance }: { performance: PerformanceDetail }) {
  const [tabIndex, setTabIndex] = useState(0)

  return (
    <div className={styles.page}>
      <BackButton />
      <ShareButton />
      <PerformanceHero performance={performance} />
      <DetailTabs labels={TAB_LABELS} selectedIndex={tabIndex} onChange={setTabIndex} />
      <div className={styles.body}>
        {tabIndex === 0 ? <InfoTab performance={performance} /> : <DetailTab performance={performance} />}
      </div>
    </div>
  )
}

const toExternalUrl = (url: string) => (/^https?:\/\//.test(url) ? url : `https://${url}`)

function getContactHref({ hostLink, hostContact }: PerformanceDetail): string | null {
  if (hostLink?.trim()) return toExternalUrl(hostLink.trim())
  if (hostContact?.trim()) return `tel:${hostContact.replace(/[^0-9+]/g, '')}`
  return null
}

function InfoTab({ performance }: { performance: PerformanceDetail }) {
  const placeName = performance.location?.locationName ?? performance.placeName
  const mapUrl = performance.location?.mapUrl
  const bookingLink = performance.bookingLink?.trim()
  const contactHref = getContactHref(performance)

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
            {contactHref && <InfoLink href={contactHref}>문의하기</InfoLink>}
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
