'use client';

import Sidebar from '@/components/Sidebar';
import { usePathname } from 'next/navigation';
import styles from './layout.module.css';

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  
  // Basic logic to determine active route name based on path
  let activeRoute = 'Overview';
  if (pathname.includes('/profile')) activeRoute = 'Edit Profile';
  if (pathname.includes('/donations')) activeRoute = 'Donations';
  if (pathname.includes('/settings')) activeRoute = 'Settings';

  return (
    <div className={styles.dashboardContainer}>
      <Sidebar activeRoute={activeRoute} />
      <div className={styles.contentArea}>
        {children}
      </div>
    </div>
  );
}
