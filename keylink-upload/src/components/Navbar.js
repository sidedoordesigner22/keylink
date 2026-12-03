import Link from 'next/link';
import Button from './ui/Button';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">
            <span className={styles.brand}>KeyLink</span>
          </Link>
        </div>
        
        <nav className={styles.navLinks}>
          <Link href="/directory" className={styles.link}>Directory</Link>
          <Link href="/onboarding" className={styles.link}>For Nonprofits</Link>
        </nav>

        <div className={styles.actions}>
          <Link href="/dashboard">
            <Button variant="secondary" className={styles.loginBtn}>Log In</Button>
          </Link>
          <Link href="/onboarding">
            <Button variant="primary">Sign Up</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
