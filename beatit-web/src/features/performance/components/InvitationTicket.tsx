import blackArrow from "@/assets/icons/performance/black_arrow.svg";
import ticketLogo from "@/assets/icons/performance/ticket_logo.svg";
import { formatDateTime } from "@/shared/lib/format";
import type { PerformanceInvitation } from "../types";
import styles from "./InvitationTicket.module.css";

export type TicketFace = "cover" | "information" | "introduction";

interface InvitationTicketProps {
  invitation: PerformanceInvitation;
  face: TicketFace;
  /** true면 팀 이름을 최대 2줄까지 보여준다. (저장 이미지용. 화면에서는 1줄) */
  wrapTeam?: boolean;
}

/** 앱의 PerformanceInvitationTicket. 부모가 정해준 크기를 가득 채운다. */
export function InvitationTicket({ invitation, face, wrapTeam = false }: InvitationTicketProps) {
  const tone = face === "introduction" ? styles.dark : styles.orange;
  return (
    <div className={styles.ticket}>
      <div className={`${styles.top} ${tone}`}>
        {face === "cover" && <CoverFace />}
        {face === "information" && <InformationFace invitation={invitation} wrapTeam={wrapTeam} />}
        {face === "introduction" && (
          <IntroductionFace description={invitation.invitationDescription} />
        )}
      </div>
      <div className={`${styles.stub} ${tone}`}>INVITATION CARD</div>
    </div>
  );
}

const LiveStageCaption = () => <p className={styles.caption}>LIVE STAGE</p>;

function CoverFace() {
  return (
    <>
      <LiveStageCaption />
      <img className={styles.logo} src={ticketLogo} alt="" />
    </>
  );
}

function InformationFace({ invitation, wrapTeam }: { invitation: PerformanceInvitation; wrapTeam: boolean }) {
  return (
    <>
      <div className={styles.infoTop}>
        <LiveStageCaption />
        <h2 className={styles.title}>{invitation.title}</h2>
        <img className={styles.arrow} src={blackArrow} alt="" />
      </div>
      <dl className={styles.details}>
        <InformationLine label="팀" value={invitation.performanceTeam ?? ""} wrap={wrapTeam} />
        <InformationLine label="날짜" value={formatDateTime(invitation.performanceDateTime)} />
        <InformationLine label="장소" value={invitation.placeName || "미정"} />
      </dl>
    </>
  );
}

function InformationLine({ label, value, wrap = false }: { label: string; value: string; wrap?: boolean }) {
  return (
    <div className={`${styles.line} ${wrap ? styles.twoLines : ""}`}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function IntroductionFace({ description }: { description: string | null }) {
  return (
    <div className={styles.introduction}>
      <LiveStageCaption />
      <p className={styles.introLabel}>공연 소개</p>
      <p className={styles.introText}>{description?.trim() || "등록된 공연 소개가 없습니다."}</p>
    </div>
  );
}
