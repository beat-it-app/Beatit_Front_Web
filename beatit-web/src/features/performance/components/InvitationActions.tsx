import { Button } from "@/shared/ui/Button";
import { Icon } from "@/shared/ui/Icon";
import styles from "./InvitationActions.module.css";

/** hidden: 아직 안 보임, inactive: 흐리게 보이고 못 누름, active: 원색으로 누를 수 있음 */
export type InvitationActionsStatus = "hidden" | "inactive" | "active";

const STATUS_CLASS: Record<InvitationActionsStatus, string> = {
  hidden: styles.hidden,
  inactive: styles.inactive,
  active: "",
};

interface InvitationActionsProps {
  status: InvitationActionsStatus;
  hasSetlist: boolean;
  onSaveInvitation: () => void;
  onSaveSetlist: () => void;
  onViewDetails: () => void;
}

export function InvitationActions({
  status,
  hasSetlist,
  onSaveInvitation,
  onSaveSetlist,
  onViewDetails,
}: InvitationActionsProps) {
  return (
    <div className={`${styles.actions} ${STATUS_CLASS[status]}`} inert={status !== "active"}>
      <Button onClick={onSaveInvitation}>
        <Icon name="performance/download" size={24} />
        초대장 저장하기
      </Button>
      <Button disabled={!hasSetlist} onClick={onSaveSetlist}>
        <Icon name="performance/download" size={24} />
        셋리스트 저장하기
      </Button>
      <Button variant="darkGray" onClick={onViewDetails}>
        공연 상세정보 보러가기
      </Button>
    </div>
  );
}
