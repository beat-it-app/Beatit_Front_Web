import type { Ref } from 'react'
import type { PerformanceInvitation } from '../types'
import { InvitationTicket } from './InvitationTicket'
import styles from './InvitationExport.module.css'

interface InvitationExportProps {
  invitation: PerformanceInvitation
  captureRef: Ref<HTMLDivElement>
}

/** 저장용 초대장 이미지(360x800). 화면 상태와 상관없이 공연 정보 티켓만 그린다. */
export function InvitationExport({ invitation, captureRef }: InvitationExportProps) {
  return (
    <div ref={captureRef} className={styles.canvas}>
      <div className={styles.ticket}>
        <InvitationTicket invitation={invitation} face="information" wrapTeam />
      </div>
      <p className={styles.notice}>
        <span>*</span>본 이미지는 공연 관람용 티켓이 아닙니다.
      </p>
      <p className={styles.guide}>관람용 티켓은 공연 상세페이지에서 운영진을 통해 구매해주세요.</p>
    </div>
  )
}
