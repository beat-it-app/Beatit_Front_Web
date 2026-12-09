import { Button } from '@/shared/ui/Button'
import styles from './InvitationActions.module.css'

interface InvitationActionsProps {
  hasSetlist: boolean
  onSaveInvitation: () => void
  onSaveSetlist: () => void
  onViewDetails: () => void
}

export function InvitationActions({
  hasSetlist,
  onSaveInvitation,
  onSaveSetlist,
  onViewDetails,
}: InvitationActionsProps) {
  return (
    <div className={styles.actions}>
      <Button onClick={onSaveInvitation}>초대장 저장하기</Button>
      <Button disabled={!hasSetlist} onClick={onSaveSetlist}>
        셋리스트 저장하기
      </Button>
      <Button variant="darkGray" onClick={onViewDetails}>
        공연 상세정보 보러가기
      </Button>
    </div>
  )
}
