import styles from './Card.module.css';

export default function Card({ children, className = '', interactive = false }) {
  const cn = [
    'glass-panel',
    styles.card,
    interactive ? styles.interactive : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={cn}>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
}
