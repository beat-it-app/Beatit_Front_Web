import type { AsyncState } from '@/shared/hooks/useAsync'
import styles from './StateMessage.module.css'

interface StateMessageProps {
  state: Exclude<AsyncState<unknown>, { status: 'success' }>
  onRetry: () => void
}

export function StateMessage({ state, onRetry }: StateMessageProps) {
  if (state.status === 'loading') {
    return <p className={styles.message}>불러오는 중이에요...</p>
  }
  return (
    <div className={styles.message}>
      <p>{state.message}</p>
      <button type="button" className={styles.retry} onClick={onRetry}>
        다시 시도
      </button>
    </div>
  )
}
