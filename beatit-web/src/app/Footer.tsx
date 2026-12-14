import mainLogo from '@/assets/icons/auth/main_logo.svg'
import { Icon } from '@/shared/ui/Icon'
import {
  CONTACT_EMAIL,
  FOOTER_COPY,
  LAUNCH_NOTIFY_FORM_URL,
  SOCIAL_LINKS,
  STORE_LINKS,
  STORE_LINKS_OPEN,
  type CopyLines,
  type FooterVariant,
} from './footerContent'
import styles from './Footer.module.css'

interface FooterProps {
  /** 'invitation'이면 초대장용 문구, 아니면 목록·상세용 문구를 보여준다. */
  variant?: FooterVariant
  /** true면 다운로드 배너 위에 회색 실선을 그어 위 콘텐츠와 분리한다. (목록·상세 화면용) */
  divided?: boolean
}

export function Footer({ variant = 'default', divided = false }: FooterProps) {
  const copy = FOOTER_COPY[variant]

  return (
    <footer className={styles.footer}>
      {/* 1. 앱 다운로드 CTA (흰 영역) */}
      <section className={`${styles.cta} ${divided ? styles.divided : ''}`}>
        <div className={styles.ctaText}>
          <span className={styles.chip}>
            Beat It 다운로드
            <Icon name="performance/download" size={14} />
          </span>
          <p className={styles.question}>
            <RichLines lines={copy.ctaQuestion} />
          </p>
        </div>
        <div className={styles.stores}>
          {STORE_LINKS.map((store) => (
            <a
              key={store.href}
              className={styles.store}
              href={STORE_LINKS_OPEN ? store.href : LAUNCH_NOTIFY_FORM_URL}
              target="_blank"
              rel="noreferrer">
              {store.label}
              <span className={styles.storeArrow}>
                <Icon name="etc/arrow_right" size={16} />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 2. 회사 정보 (검은 영역) */}
      <section className={styles.info}>
        <img className={styles.logo} src={mainLogo} alt="Beat It!" />
        <div className={styles.socials}>
          {SOCIAL_LINKS.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label}>
              <Icon name={link.icon} size={16} />
            </a>
          ))}
        </div>
        <p className={styles.company}>
          Beat Labs | <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <div className={styles.notices}>
          {copy.notices.map((notice) => (
            <p key={notice}>{notice}</p>
          ))}
        </div>
        <p className={styles.copyright}>© 2026 Beat Labs. All rights reserved.</p>
      </section>
    </footer>
  )
}

/** CopyLines를 줄바꿈(<br />)과 굵은 글씨(<strong>)로 그린다. */
function RichLines({ lines }: { lines: CopyLines }) {
  return lines.map((line, lineIndex) => (
    <span key={lineIndex}>
      {lineIndex > 0 && <br />}
      {line.map((segment, index) =>
        // typeof로 "문자열인지, 객체인지" 좁혀서(narrowing) 각각 다르게 그린다.
        typeof segment === 'string' ? segment : <strong key={index}>{segment.strong}</strong>,
      )}
    </span>
  ))
}
