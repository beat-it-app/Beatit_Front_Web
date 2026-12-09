export type PerformanceFilter = 'ALL' | 'UPCOMING' | 'PAST'
export type TicketPriceType = 'FREE' | 'ADVANCE' | 'ON_SITE' | 'GENERAL'

export interface PerformanceListItem {
  performancePublicId: string
  title: string
  performanceDateTime: string
  posterImageUrl: string | null
}

export interface PerformanceList {
  upcoming: PerformanceListItem[]
  past: PerformanceListItem[]
  totalCount: number
  hasNext: boolean
}

export interface PerformanceFile {
  fileId: number
  originalFileName: string
  cdnUrl: string
  previewCdnUrl: string | null
  fileType: 'POSTER' | 'DETAIL_IMAGE'
  displayOrder: number
}

export interface PerformanceLocation {
  locationId: number
  locationName: string | null
  roadAddress: string | null
  mapUrl: string | null
}

export interface PerformancePrice {
  priceType: TicketPriceType
  price: number
}

export interface PerformanceDetail {
  performancePublicId: string
  teamName: string | null
  title: string
  description: string | null
  performanceDateTime: string
  location: PerformanceLocation | null
  placeName: string | null
  poster: PerformanceFile | null
  prices: PerformancePrice[]
  bookingDeadline: string | null
  bookingLink: string | null
  hostName: string
  hostContact: string | null
  hostLink: string | null
  detailImages: PerformanceFile[]
  detailInfo: string | null
  performanceStatus: 'UPCOMING' | 'PAST'
}

export interface SetlistMusic {
  musicTitle: string
  musicArtist: string
  musicPreviewUrl: string | null
  musicImageUrl: string | null
  description: string | null
}

export interface SetlistTeam {
  teamName: string | null
  musics: SetlistMusic[]
}

export interface PerformanceInvitation {
  title: string
  performanceTeam: string | null
  performanceDateTime: string
  placeName: string | null
  invitationDescription: string | null
  setlist: SetlistTeam[] | null
}
