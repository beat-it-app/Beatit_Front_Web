import subLogo from "@/assets/icons/auth/sub_logo.svg";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <img className={styles.logo} src={subLogo} alt="Beat It!" />
      <p className={styles.text_bold}>Copyright 2026 Beat Labs. All rights reserved.</p>
      <p className={styles.text}>이 사이트는 Beat It 모바일 공연 초대장입니다.</p>
      <p className={styles.text}>해당 공연은 호스트에게 문의해주세요.</p>
      <br />
      <p className={styles.text_bold}>
        Beat Labs<span>｜onbeat.it@gmail.com</span>
      </p>

      <p className={styles.brand}>
        <strong>Beat It</strong> 공연 초대장
      </p>
    </footer>
  );
}
