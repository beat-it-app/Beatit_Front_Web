import { formatWon } from '@/shared/lib/format'
import type { PerformancePrice, TicketPriceType } from '../types'

const LABELS: Record<TicketPriceType, string> = {
  FREE: '무료 공연',
  ADVANCE: '사전 예매',
  ON_SITE: '현장 예매',
  GENERAL: '일반 예매',
}

export function formatTicketInfo(prices: PerformancePrice[]): string {
  if (prices.length === 0) return '티켓 정보 없음'
  if (prices.some((price) => price.priceType === 'FREE')) return LABELS.FREE
  return prices.map(({ priceType, price }) => `${LABELS[priceType]} ${formatWon(price)}`).join(' / ')
}
