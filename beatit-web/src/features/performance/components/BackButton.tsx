import { useNavigate } from 'react-router-dom'
import { Icon } from '@/shared/ui/Icon'
import styles from './BackButton.module.css'

/** 앱 상단의 뒤로가기. 링크로 바로 들어와 이전 페이지가 없으면 공연 목록으로 보낸다. */
export function BackButton() {
  const navigate = useNavigate()
  const hasHistory = (window.history.state?.idx ?? 0) > 0

  return (
    <button
      type="button"
      className={styles.back}
      aria-label="뒤로가기"
      onClick={() => (hasHistory ? navigate(-1) : navigate('/performances'))}
    >
      <Icon name="appbar/back" size={24} />
    </button>
  )
}
