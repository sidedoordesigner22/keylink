import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandGroup}>
          <h3 className={styles.brand}>KeyLink</h3>
          <p className={styles.tagline}>The modern hub for nonprofits and skilled volunteers.</p>
        </div>
        <div className={styles.links}>
          <div className={styles.linkColumn}>
            <h4>Platform</h4>
            <a href="/directory">Directory</a>
            <a href="/onboarding">For Nonprofits</a>
            <a href="/pricing">Pricing</a>
          </div>
          <div className={styles.linkColumn}>
            <h4>Legal</h4>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        &copy; {new Date().getFullYear()} KeyLink. All rights reserved.
      </div>
    </footer>
  );
}
