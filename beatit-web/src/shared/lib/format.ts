const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']
const KST_OFFSET_MS = 9 * 60 * 60 * 1000
const DAY_MS = 86_400_000

/** 서버 시각은 어느 지역에서 보든 한국 시각(KST)으로 보여준다. */
function toKstClock(iso: string) {
  const date = new Date(new Date(iso).getTime() + KST_OFFSET_MS)
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    weekday: WEEKDAYS[date.getUTCDay()],
    hour: date.getUTCHours(),
    minute: String(date.getUTCMinutes()).padStart(2, '0'),
    dayNumber: Math.floor(date.getTime() / DAY_MS),
  }
}

export function formatShortDate(iso: string): string {
  const { year, month, day } = toKstClock(iso)
  return `${year}. ${month}. ${day}.`
}

export function formatDateTime(iso: string): string {
  const { hour, minute } = toKstClock(iso)
  return `${formatShortDate(iso)} ${hour}:${minute}`
}

export function formatFullDateTime(iso: string): string {
  const { year, month, day, weekday, hour, minute } = toKstClock(iso)
  return `${year}년 ${month}월 ${day}일 (${weekday}) ${hour}:${minute}`
}

/** 앱 PerformanceHero의 D-Day 규칙: 기준일이 오늘이면 D-Day, 지났으면 D+n */
export function formatDDay(iso: string, now = new Date()): string {
  const days = toKstClock(iso).dayNumber - toKstClock(now.toISOString()).dayNumber
  if (days === 0) return 'D-Day'
  return days > 0 ? `D-${days}` : `D+${-days}`
}

export const formatWon = (amount: number) => `${amount.toLocaleString('ko-KR')}원`
