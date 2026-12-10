import { Link, useParams } from 'react-router-dom'
import { ShareButton } from './ShareButton'
import styles from './TopActionBar.module.css'

/** 바가 놓이는 방식. 화면마다 위치만 다르고 모양(10% 흰 배경 + 버튼)은 같다. */
type TopActionBarPlacement =
  | 'static' // 목록: 페이지 맨 위에 그냥 놓인다.
  | 'overlay' // 상세: 포스터 배경 위에 겹쳐 놓인다.
  | 'sticky' // 초대장: 스크롤해도 위에 붙어 있다.

interface TopActionBarProps {
  placement: TopActionBarPlacement
}

/**
 * 상단 버튼 바. 공연 목록·상세·초대장에서 함께 쓴다.
 * - 목록 화면: [URL 복사] → 목록 주소 복사
 * - 상세·초대장 화면: [공연 목록] [URL 복사] → 상세 주소 복사
 * 주소에 :publicId가 있으면 상세·초대장, 없으면 목록이라고 판단한다.
 */
export function TopActionBar({ placement }: TopActionBarProps) {
  const { publicId } = useParams()
  const isList = !publicId
  const copyPath = isList ? '/performances' : `/performances/${publicId}`

  return (
    <header className={`${styles.bar} ${styles[placement]}`}>
      {!isList && (
        <Link to="/performances" className={styles.action}>
          공연 목록
        </Link>
      )}
      <ShareButton path={copyPath} className={styles.action} />
    </header>
  )
}
