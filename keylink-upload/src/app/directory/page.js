import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import styles from './page.module.css';

// Mock data
const MOCK_NONPROFITS = [
  { id: '1', name: 'Code for Good', cause: 'Education', location: 'San Francisco, CA', description: 'Teaching kids to code in underserved communities.' },
  { id: '2', name: 'Ocean Cleanup', cause: 'Environment', location: 'Global', description: 'Removing plastic from the worlds oceans.' },
  { id: '3', name: 'Food Bank Center', cause: 'Hunger', location: 'New York, NY', description: 'Providing meals to families in need.' },
  { id: '4', name: 'Animal Rescue', cause: 'Animals', location: 'Austin, TX', description: 'Shelter and adoption services for strays.' },
];

export default function Directory() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Nonprofit Directory</h1>
        <p className={styles.subtitle}>Discover and support organizations making an impact.</p>
      </div>

      <div className={styles.content}>
        {/* Filters Sidebar */}
        <aside className={styles.filters}>
          <div className={styles.filterGroup}>
            <h3>Cause Area</h3>
            <label className={styles.checkbox}>
              <input type="checkbox" /> Education
            </label>
            <label className={styles.checkbox}>
              <input type="checkbox" /> Environment
            </label>
            <label className={styles.checkbox}>
              <input type="checkbox" /> Healthcare
            </label>
          </div>
          
          <div className={styles.filterGroup}>
            <h3>Location</h3>
            <select className={styles.select}>
              <option>Anywhere</option>
              <option>Remote / Global</option>
              <option>Local (US)</option>
            </select>
          </div>
          
          <Button variant="primary" fullWidth>Apply Filters</Button>
        </aside>

        {/* Results Grid */}
        <div className={styles.results}>
          <div className={styles.resultsHeader}>
            <span>Showing {MOCK_NONPROFITS.length} nonprofits</span>
            <select className={styles.sortSelect}>
              <option>Sort by: Recommended</option>
              <option>Newest</option>
            </select>
          </div>

          <div className={styles.grid}>
            {MOCK_NONPROFITS.map(org => (
              <Card key={org.id} interactive className={styles.orgCard}>
                <div className={styles.orgMeta}>
                  <span className={styles.causeTag}>{org.cause}</span>
                  <span className={styles.locationTag}>{org.location}</span>
                </div>
                <h3 className={styles.orgName}>{org.name}</h3>
                <p className={styles.orgDesc}>{org.description}</p>
                <div className={styles.orgActions}>
                  <a href={`/profile/${org.id}`}>
                    <Button variant="outline" fullWidth>View Profile</Button>
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
