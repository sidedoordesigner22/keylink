import styles from './Button.module.css';

export default function Button({ children, variant = 'primary', className = '', fullWidth, ...props }) {
  const cn = [
    styles.button,
    styles[variant],
    fullWidth ? styles['w-full'] : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button className={cn} {...props}>
      {children}
    </button>
  );
}
