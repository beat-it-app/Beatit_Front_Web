import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { formatFullDateTime } from '@/shared/lib/format'
import { Button } from '@/shared/ui/Button'
import { StateMessage } from '@/shared/ui/StateMessage'
import { Tabs } from '@/shared/ui/Tabs'
import { InfoItem } from '../components/InfoItem'
import { PerformanceHero } from '../components/PerformanceHero'
import { usePerformanceDetail } from '../hooks/usePerformanceDetail'
import { canBook } from '../lib/booking'
import { formatTicketInfo } from '../lib/ticketInfo'
import type { PerformanceDetail } from '../types'
import styles from './PerformanceDetailPage.module.css'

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
      <PerformanceHero performance={performance} />
      <Tabs labels={['공연 정보', '상세 정보']} selectedIndex={tabIndex} onChange={setTabIndex} />
      <div className={styles.body}>
        {tabIndex === 0 ? <InfoTab performance={performance} /> : <DetailTab performance={performance} />}
      </div>
    </div>
  )
}

function InfoTab({ performance }: { performance: PerformanceDetail }) {
  const placeName = performance.location?.locationName ?? performance.placeName
  const mapUrl = performance.location?.mapUrl

  return (
    <>
      {performance.teamName && <InfoItem label="공연 팀">{performance.teamName}</InfoItem>}
      <InfoItem label="공연 소개">{performance.description ?? '등록된 공연 소개가 없어요.'}</InfoItem>
      <InfoItem label="공연 시간">{formatFullDateTime(performance.performanceDateTime)}</InfoItem>
      {placeName && (
        <InfoItem label="공연 장소">
          {placeName}{' '}
          {mapUrl && (
            <a href={mapUrl} target="_blank" rel="noreferrer">
              지도보기
            </a>
          )}
        </InfoItem>
      )}
      <InfoItem label="티켓 정보">{formatTicketInfo(performance.prices)}</InfoItem>
      <InfoItem label="호스트">
        {performance.hostName}{' '}
        {performance.hostLink && (
          <a href={performance.hostLink} target="_blank" rel="noreferrer">
            문의하기
          </a>
        )}
      </InfoItem>
      <BookingButton performance={performance} />
    </>
  )
}

function DetailTab({ performance }: { performance: PerformanceDetail }) {
  const hasContent = performance.detailInfo || performance.detailImages.length > 0
  if (!hasContent) return <p className={styles.empty}>등록된 상세 정보가 없어요.</p>

  return (
    <>
      {performance.detailInfo && <InfoItem label="상세 정보">{performance.detailInfo}</InfoItem>}
      {performance.detailImages.map((image) => (
        <img key={image.fileId} className={styles.detailImage} src={image.cdnUrl} alt={image.originalFileName} />
      ))}
    </>
  )
}

function BookingButton({ performance }: { performance: PerformanceDetail }) {
  const bookable = canBook(performance)
  return (
    <Button
      disabled={!bookable}
      onClick={() => window.open(performance.bookingLink!, '_blank', 'noopener')}
    >
      {bookable ? '예매하기' : '예매할 수 없는 공연이에요'}
    </Button>
  )
}
