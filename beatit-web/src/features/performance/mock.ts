import type {
  PerformanceDetail,
  PerformanceInvitation,
  PerformanceList,
  PerformanceListItem,
  PerformanceFilter,
} from './types'

const DAY = 86_400_000
const daysFromNow = (days: number) => new Date(Date.now() + days * DAY).toISOString()

const detail = (id: string, title: string, days: number): PerformanceDetail => ({
  performancePublicId: id,
  teamName: '알사탕, ABA, BBQ',
  title,
  description: '안녕하세요, 말나가는 밴드입니다.\n소소하고 행복한 음악을 즐기는 대학생 연합 밴드의 공연이 열립니다. 함께 즐거운 시간 가져요!',
  performanceDateTime: daysFromNow(days),
  location: {
    locationId: 1,
    locationName: '홍대 스칼렛82',
    roadAddress: '서울 마포구 와우산로 82',
    mapUrl: 'https://map.kakao.com',
  },
  placeName: '홍대 스칼렛82',
  poster: null,
  prices: [
    { priceType: 'ADVANCE', price: 5000 },
    { priceType: 'ON_SITE', price: 6000 },
  ],
  bookingDeadline: daysFromNow(days - 1),
  bookingLink: 'https://example.com/booking',
  hostName: '노영서',
  hostContact: '010-1234-5678',
  hostLink: 'https://instagram.com',
  detailImages: [],
  detailInfo: '공연 시작 30분 전부터 입장이 가능합니다.\n음료 반입은 불가합니다.',
  performanceStatus: days >= 0 ? 'UPCOMING' : 'PAST',
})

const details = [
  detail('11111111-1111-1111-1111-111111111111', '뭔가 공연의 제목', 5),
  detail('22222222-2222-2222-2222-222222222222', '제 12회 정기 밴드 공연', 20),
  detail('33333333-3333-3333-3333-333333333333', '지난 가을 합동 공연', -30),
]

const toListItem = (item: PerformanceDetail): PerformanceListItem => ({
  performancePublicId: item.performancePublicId,
  title: item.title,
  performanceDateTime: item.performanceDateTime,
  posterImageUrl: null,
})

const wait = <T>(value: T) => new Promise<T>((resolve) => setTimeout(() => resolve(value), 300))

export function mockList(filter: PerformanceFilter, keyword: string): Promise<PerformanceList> {
  const matched = details
    .filter((item) => item.title.includes(keyword))
    .map(toListItem)
  const upcoming = filter === 'PAST' ? [] : matched.filter((item) => new Date(item.performanceDateTime) > new Date())
  const past = filter === 'UPCOMING' ? [] : matched.filter((item) => new Date(item.performanceDateTime) <= new Date())
  return wait({ upcoming, past, totalCount: upcoming.length + past.length, hasNext: false })
}

export function mockDetail(publicId: string): Promise<PerformanceDetail> {
  const found = details.find((item) => item.performancePublicId === publicId)
  return found ? wait(found) : Promise.reject(new Error('공연을 찾을 수 없어요.'))
}

const song = (musicTitle: string) => ({
  musicTitle,
  musicArtist: 'nct wish',
  musicPreviewUrl: null,
  musicImageUrl: null,
  description: '첫 곡은 신나게 시작해요!\n참여 아티스트 명단: 노영서, 송하은',
})

export function mockInvitation(publicId: string): Promise<PerformanceInvitation> {
  const found = details.find((item) => item.performancePublicId === publicId)
  if (!found) return Promise.reject(new Error('초대장을 찾을 수 없어요.'))
  return wait({
    title: found.title,
    performanceTeam: found.teamName,
    performanceDateTime: found.performanceDateTime,
    placeName: found.placeName,
    invitationDescription: '대학생 세 팀이 모여서 청춘을 노래합니다. 많이 모여서 즐겨주세요.',
    setlist: [
      { teamName: '알사탕', musics: [song('Color'), song('Wish'), song('Sticky')] },
      { teamName: 'ABA', musics: [song('Color')] },
      { teamName: 'BBQ', musics: [song('Wish')] },
      { teamName: '롱셋', musics: Array.from({ length: 12 }, (_, i) => song(`Song ${i + 1}`)) },
    ],
  })
}
