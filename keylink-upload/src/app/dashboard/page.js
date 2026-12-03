import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import styles from './page.module.css';

export default function DashboardOverview() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Welcome back, Code for Good!</h1>
        <p className={styles.date}>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      <div className={styles.statsGrid}>
        <Card className={styles.statCard}>
          <div className={styles.iconBox}>👁</div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Profile Views</p>
            <h3 className={styles.statValue}>1,248</h3>
            <span className={styles.trendPositive}>+12% this week</span>
          </div>
        </Card>
        
        <Card className={styles.statCard}>
          <div className={styles.iconBox}>🤝</div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Volunteer Apps</p>
            <h3 className={styles.statValue}>24</h3>
            <span className={styles.trendPositive}>5 pending</span>
          </div>
        </Card>
        
        <Card className={styles.statCard}>
          <div className={styles.iconBox}>💰</div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Total Raised</p>
            <h3 className={styles.statValue}>$45,200</h3>
            <span className={styles.trendNeutral}>view donations</span>
          </div>
        </Card>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.mainCol}>
          <h2 className={styles.sectionTitle}>Recent Activity</h2>
          <Card>
            <div className={styles.activityItem}>
              <div className={styles.actDot}></div>
              <div>
                <p><strong>Sarah J.</strong> applied for <em>Senior React Mentor</em></p>
                <span className={styles.actTime}>2 hours ago</span>
              </div>
              <Button variant="outline" className={styles.actBtn}>Review</Button>
            </div>
            <div className={styles.activityItem}>
              <div className={styles.actDot}></div>
              <div>
                <p><strong>Anonymous</strong> donated $100</p>
                <span className={styles.actTime}>Yesterday</span>
              </div>
              <Button variant="outline" className={styles.actBtn}>Say Thanks</Button>
            </div>
            <div className={styles.activityItem}>
              <div className={styles.actDot}></div>
              <div>
                <p>Profile was approved by KeyLink administrators</p>
                <span className={styles.actTime}>Last week</span>
              </div>
            </div>
          </Card>
        </div>
        
        <div className={styles.sideCol}>
          <h2 className={styles.sectionTitle}>Quick Actions</h2>
          <Card>
            <div className={styles.actionLinks}>
              <a href="/dashboard/profile" className={styles.actionLink}>Edit Public Profile &rarr;</a>
              <a href="/dashboard/needs" className={styles.actionLink}>Post a New Need &rarr;</a>
              <a href="/profile/1" className={styles.actionLink}>View Public Page &rarr;</a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
