import { Outlet } from 'react-router-dom'
import { Footer } from './Footer'
import styles from './AppLayout.module.css'

export function AppLayout() {
  return (
    <div className={styles.column}>
      <main className={styles.content}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
