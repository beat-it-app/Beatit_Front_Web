import type { PerformanceDetail } from '../types'

export function canBook({ performanceStatus, bookingLink, bookingDeadline }: PerformanceDetail): boolean {
  if (performanceStatus === 'PAST' || !bookingLink) return false
  return !bookingDeadline || new Date(bookingDeadline) > new Date()
}
