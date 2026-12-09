import blackArrow from "@/assets/icons/performance/black_arrow.svg";
import ticketLogo from "@/assets/icons/performance/ticket_logo.svg";
import { formatDateTime } from "@/shared/lib/format";
import type { PerformanceInvitation } from "../types";
import styles from "./InvitationTicket.module.css";

export type TicketFace = "cover" | "information" | "introduction";

interface InvitationTicketProps {
  invitation: PerformanceInvitation;
  face: TicketFace;
}

/** 앱의 PerformanceInvitationTicket. 부모가 정해준 크기를 가득 채운다. */
export function InvitationTicket({ invitation, face }: InvitationTicketProps) {
  const tone = face === "introduction" ? styles.dark : styles.orange;
  return (
    <div className={styles.ticket}>
      <div className={`${styles.top} ${tone}`}>
        {face === "cover" && <CoverFace />}
        {face === "information" && <InformationFace invitation={invitation} />}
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

function InformationFace({ invitation }: { invitation: PerformanceInvitation }) {
  return (
    <>
      <div className={styles.infoTop}>
        <LiveStageCaption />
        <h2 className={styles.title}>{invitation.title}</h2>
        <img className={styles.arrow} src={blackArrow} alt="" />
      </div>
      <dl className={styles.details}>
        <InformationLine label="팀" value={invitation.performanceTeam ?? ""} />
        <InformationLine label="날짜" value={formatDateTime(invitation.performanceDateTime)} />
        <InformationLine label="장소" value={invitation.placeName || "미정"} />
      </dl>
    </>
  );
}

function InformationLine({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.line}>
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
