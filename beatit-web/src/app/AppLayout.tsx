import { Outlet, useMatch } from 'react-router-dom'
import { Footer } from './Footer'
import styles from './AppLayout.module.css'

export function AppLayout() {
  // 현재 주소가 초대장 경로와 맞으면 객체, 아니면 null을 돌려준다.
  const isInvitation = useMatch('/performances/:publicId/invitation') !== null

  return (
    <div className={styles.column}>
      <main className={styles.content}>
        <Outlet />
      </main>
      {/* 목록·상세는 다운로드 배너 위에 선을 그어 본문과 분리한다. */}
      <Footer variant={isInvitation ? 'invitation' : 'default'} divided={!isInvitation} />
    </div>
  )
}
