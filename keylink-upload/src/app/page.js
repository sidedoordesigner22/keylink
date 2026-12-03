import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Connect with <span>Causes</span> That Matter
          </h1>
          <p className={styles.subtitle}>
            KeyLink bridges the gap between passionate volunteers and impactful nonprofits. 
            Discover organizations, contribute your skills, and make a real difference.
          </p>
          <div className={styles.searchBox}>
            <input 
              type="text" 
              placeholder="Search for nonprofits by name, cause, or location..."
              className={styles.searchInput}
            />
            <Link href="/directory">
              <Button variant="primary" className={styles.searchBtn}>Search Directory</Button>
            </Link>
          </div>
        </div>
        
        {/* Glassmorphism Decorative Elements */}
        <div className={`${styles.blob} ${styles.blob1}`}></div>
        <div className={`${styles.blob} ${styles.blob2}`}></div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          <Card className={styles.statCard}>
            <h3 className={styles.statNumber}>500+</h3>
            <p className={styles.statLabel}>Active Nonprofits</p>
          </Card>
          <Card className={styles.statCard}>
            <h3 className={styles.statNumber}>10k+</h3>
            <p className={styles.statLabel}>Volunteers Matched</p>
          </Card>
          <Card className={styles.statCard}>
            <h3 className={styles.statNumber}>$2M+</h3>
            <p className={styles.statLabel}>Donations Facilitated</p>
          </Card>
          <Card className={styles.statCard}>
            <h3 className={styles.statNumber}>50+</h3>
            <p className={styles.statLabel}>Causes Supported</p>
          </Card>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>Are you a Nonprofit?</h2>
        <p className={styles.ctaText}>Create your profile today and start connecting with volunteers and donors.</p>
        <Link href="/onboarding">
          <Button variant="primary">Get Started Now</Button>
        </Link>
      </section>
    </div>
  );
}
