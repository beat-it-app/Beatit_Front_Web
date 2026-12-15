import { Link, useLocation, useParams } from 'react-router-dom'
import { Icon } from '@/shared/ui/Icon'
import { ShareButton } from './ShareButton'
import styles from './TopActionBar.module.css'

/** 바가 놓이는 방식. 화면마다 위치·배경만 다르고 버튼 구성은 아래 규칙을 따른다. */
export type TopActionBarPlacement =
  | 'static' // 목록: 페이지 맨 위에 그냥 놓인다.
  | 'overlay' // 상세: 포스터 배경 위에 겹쳐 놓인다.
  | 'sticky' // 초대장: 스크롤해도 위에 붙어 있다.

interface TopActionBarProps {
  placement: TopActionBarPlacement
}

/**
 * 상단 버튼 바. 공연 목록·상세·초대장에서 함께 쓴다.
 * - 상세: 왼쪽 [공연 목록 아이콘], 오른쪽 [링크 아이콘]
 * - 목록·초대장: 오른쪽 [링크 아이콘]만
 * 링크 아이콘은 지금 보고 있는 페이지 주소를 그대로 복사한다.
 */
export function TopActionBar({ placement }: TopActionBarProps) {
  const { publicId } = useParams()
  const { pathname } = useLocation()
  const showListButton = placement === 'overlay' && publicId !== undefined

  return (
    <header className={`${styles.bar} ${styles[placement]}`}>
      {showListButton && (
        <Link to="/performances" className={styles.action} aria-label="공연 목록">
          <Icon name="performance/list" size={24} />
        </Link>
      )}
      <ShareButton path={pathname} className={`${styles.action} ${styles.end}`} />
    </header>
  )
}
