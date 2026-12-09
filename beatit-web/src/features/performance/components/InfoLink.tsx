import type { ReactNode } from 'react'
import { Icon } from '@/shared/ui/Icon'
import styles from './InfoLink.module.css'

interface InfoLinkProps {
  href: string
  children: ReactNode
  withToggleIcon?: boolean
}

/** 상세 정보의 주황색 밑줄 링크(예매 링크, 지도보기, 문의하기). 새 탭으로 연다. */
export function InfoLink({ href, children, withToggleIcon = false }: InfoLinkProps) {
  return (
    <a className={styles.link} href={href} target="_blank" rel="noreferrer">
      <span className={styles.text}>{children}</span>
      {withToggleIcon && <Icon name="cal/toggle_down" size={20} />}
    </a>
  )
}
