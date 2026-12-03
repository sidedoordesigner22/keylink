import Link from 'next/link';
import styles from './Sidebar.module.css';

export default function Sidebar({ activeRoute }) {
  const routes = [
    { name: 'Overview', path: '/dashboard' },
    { name: 'Edit Profile', path: '/dashboard/profile' },
    { name: 'Donations', path: '/dashboard/donations' },
    { name: 'Settings', path: '/dashboard/settings' },
  ];

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        {routes.map((route) => (
          <Link 
            key={route.path} 
            href={route.path}
            className={`${styles.link} ${activeRoute === route.name ? styles.active : ''}`}
          >
            {route.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
