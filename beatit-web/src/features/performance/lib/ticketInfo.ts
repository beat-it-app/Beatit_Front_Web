import { formatWon } from '@/shared/lib/format'
import type { PerformancePrice, TicketPriceType } from '../types'

const PAID_TYPES: { type: TicketPriceType; label: string }[] = [
  { type: 'GENERAL', label: '일반 예매' },
  { type: 'ADVANCE', label: '사전 예매' },
  { type: 'ON_SITE', label: '현장 예매' },
]

/** 앱의 _ticketDescription과 같은 순서와 문구로 가격을 보여준다. */
export function formatTicketInfo(prices: PerformancePrice[]): string {
  if (prices.some((price) => price.priceType === 'FREE')) return '무료 공연'
  const parts = PAID_TYPES.flatMap(({ type, label }) => {
    const price = prices.find((item) => item.priceType === type)
    return price ? [`${label} ${formatWon(price.price)}`] : []
  })
  return parts.length > 0 ? parts.join(' / ') : '티켓 정보 없음'
}
