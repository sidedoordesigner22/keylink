import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import styles from './page.module.css';

export default async function Profile({ params }) {
  // In real app, fetch from Firebase using params.id
  const { id } = await params;
  
  return (
    <div className={styles.container}>
      {/* Cover Image Header */}
      <div className={styles.coverImage}></div>

      <div className={styles.contentWrap}>
        <div className={styles.mainContent}>
          <div className={styles.headerInfo}>
            <div className={styles.logo}></div>
            <div className={styles.titleBlock}>
              <div className={styles.metaRow}>
                <span className={styles.causeTag}>Education</span>
                <span className={styles.locationTag}>San Francisco, CA</span>
              </div>
              <h1 className={styles.name}>Code for Good (ID: {id})</h1>
              <p className={styles.mission}>Empowering the next generation of builders through free coding education.</p>
            </div>
          </div>

          <div className={styles.section}>
            <h2>About Us</h2>
            <p>
              We believe that every child deserves access to computer science education, regardless of their zip code. 
              Since 2018, we have taught over 5,000 students the fundamentals of web development and software engineering.
            </p>
          </div>

          <div className={styles.section}>
            <h2>Current Needs</h2>
            <div className={styles.needsList}>
              <Card className={styles.needCard}>
                <h4>Senior React Mentors</h4>
                <p>Looking for 5 experienced developers to mentor our advanced cohort 2 hours/week.</p>
                <Button variant="outline">Apply to Volunteer</Button>
              </Card>
              <Card className={styles.needCard}>
                <h4>Laptops for Students</h4>
                <p>We need 20 refurbished MacBooks or Windows laptops less than 4 years old.</p>
                <Button variant="outline">Donate Equipment</Button>
              </Card>
            </div>
          </div>
        </div>

        {/* Sidebar Donation Block */}
        <aside className={styles.sidebar}>
          <Card className={styles.donationCard}>
            <h3>Support Our Mission</h3>
            <p>Your donation goes directly toward laptops, curriculum, and instructor stipends.</p>
            
            <div className={styles.amountGrid}>
              <button className={styles.amountBtn}>$25</button>
              <button className={`${styles.amountBtn} ${styles.active}`}>$50</button>
              <button className={styles.amountBtn}>$100</button>
              <button className={styles.amountBtn}>Other</button>
            </div>

            <Button variant="primary" fullWidth className={styles.donateBtn}>Donate Now</Button>
            
            <div className={styles.statsRow}>
              <div>
                <strong>$45k</strong>
                <span>Raised</span>
              </div>
              <div>
                <strong>350</strong>
                <span>Donors</span>
              </div>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
