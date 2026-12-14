import { useScrollLock } from '@/shared/hooks/useScrollLock'
import { Spinner } from '@/shared/ui/Spinner'
import { TopActionBar, type TopActionBarPlacement } from './TopActionBar'
import styles from './PageLoading.module.css'

/**
 * 화면을 불러오는 동안 보여주는 검정 로딩 화면.
 * 앱바는 그대로 보여주고, 앱바를 뺀 나머지 화면 한가운데에 스피너를 둔다.
 * 로딩 중에는 스크롤을 막아서 아래 푸터가 보이지 않는다.
 */
export function PageLoading({ placement }: { placement: TopActionBarPlacement }) {
  useScrollLock(true)
  return (
    <div className={styles.screen}>
      <TopActionBar placement={placement} />
      <div className={`${styles.center} ${placement === 'overlay' ? styles.belowOverlay : ''}`}>
        <Spinner />
      </div>
    </div>
  )
}
