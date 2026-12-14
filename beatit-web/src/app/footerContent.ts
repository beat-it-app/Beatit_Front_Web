/**
 * 푸터에 들어가는 문구와 링크를 한곳에 모아 둔 설정 파일.
 * 디자인(Footer.tsx / Footer.module.css)과 내용을 분리해 두면, 문구만 바꿀 때 이 파일만 고치면 된다.
 */

/** 푸터 종류. 초대장 화면과 목록·상세 화면의 문구가 다르다. */
export type FooterVariant = 'invitation' | 'default'

/**
 * 문구 한 조각. 그냥 문자열이면 보통 글씨, { strong }이면 굵은 글씨.
 * 이렇게 "A 또는 B" 모양을 허용하는 타입을 유니온 타입이라고 한다.
 */
export type CopySegment = string | { strong: string }

/** 한 줄 = 조각들의 배열. 여러 줄 = 줄들의 배열. */
export type CopyLines = CopySegment[][]

interface FooterCopy {
  /** CTA 영역 질문 문구 (줄 단위) */
  ctaQuestion: CopyLines
  /** 회색 안내 문구 */
  notices: string[]
}

/** Record<키 타입, 값 타입>: variant마다 FooterCopy를 빠짐없이 갖도록 타입으로 강제한다. */
export const FOOTER_COPY: Record<FooterVariant, FooterCopy> = {
  invitation: {
    ctaQuestion: [
      ['나도 ', { strong: '우리 밴드 공연' }],
      [{ strong: '초대장' }, '을 만들고 싶다면?'],
    ],
    notices: [
      '이 페이지는 Beat It 앱에서 만든 모바일 공연 초대장입니다.',
      'Beat Labs는 공연의 주최자가 아니며, 공연 일정·장소·내용에 대한 문의는 공연 호스트에게 해주세요.',
    ],
  },
  default: {
    ctaQuestion: [
      [{ strong: '우리 밴드 공연' }, '도'],
      [{ strong: 'Beat It' }, '에 올리고 싶다면?'],
    ],
    notices: [
      '공연 정보는 각 공연 호스트가 직접 등록한 내용입니다.',
      'Beat Labs는 공연의 주최자가 아니며, 공연 관련 문의는 해당 공연 호스트에게 해주세요.',
    ],
  },
}

export const CONTACT_EMAIL = 'onbeat.it@gmail.com'

/**
 * 앱 출시 전까지 스토어 버튼은 출시 알림 신청 구글폼으로 보낸다.
 * 출시 후에는 STORE_LINKS_OPEN을 true로 바꾸면 아래 STORE_LINKS의 스토어 주소로 바로 연결된다.
 */
export const STORE_LINKS_OPEN = false
export const LAUNCH_NOTIFY_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeZJnLFrq9uD112G1MVFXlUDp3XNRgT4K2nSauffRDPvNkDAA/viewform'

export const STORE_LINKS = [
  { label: '플레이스토어 바로가기', href: 'https://play.google.com/store/apps/details?id=com.beatit.android' },
  { label: '앱스토어 바로가기', href: 'https://apps.apple.com/app/id6819216969' },
] as const

/** SNS·연락 링크. icon은 assets/icons 아래 경로(.svg 제외). 늘리고 싶으면 배열에 추가하면 된다. */
export const SOCIAL_LINKS = [
  { label: 'Instagram', icon: 'team/instagram', href: 'https://www.instagram.com/onbeat.it' },
  { label: '카카오톡 채널', icon: 'navigation/chat', href: 'http://pf.kakao.com/_GvLxeX' },
  { label: '이메일', icon: 'etc/mail', href: `mailto:${CONTACT_EMAIL}` },
] as const
