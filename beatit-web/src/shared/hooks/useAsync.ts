import { useEffect, useState } from 'react'

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: T }

interface Settled<T> {
  load: () => Promise<T>
  attempt: number
  state: Exclude<AsyncState<T>, { status: 'loading' }>
}

/** load는 useCallback으로 감싸서 넘겨야 한다. 바뀔 때마다 다시 불러온다. */
export function useAsync<T>(load: () => Promise<T>) {
  const [attempt, setAttempt] = useState(0)
  const [settled, setSettled] = useState<Settled<T> | null>(null)

  useEffect(() => {
    let cancelled = false
    load()
      .then((data) => !cancelled && setSettled({ load, attempt, state: { status: 'success', data } }))
      .catch((error: Error) => {
        if (!cancelled) setSettled({ load, attempt, state: { status: 'error', message: error.message } })
      })
    return () => {
      cancelled = true
    }
  }, [load, attempt])

  const isCurrent = settled?.load === load && settled.attempt === attempt
  const state: AsyncState<T> = isCurrent ? settled.state : { status: 'loading' }

  return { state, retry: () => setAttempt((count) => count + 1) }
}
