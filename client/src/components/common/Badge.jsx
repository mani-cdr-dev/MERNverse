import styles from './Badge.module.css';

/**
 * Compact status, difficulty, or category pill.
 */
export function Badge({
  children,
  variant = 'default',
  size = 'md',
  className = '',
}) {
  const classes = [styles.badge, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{children}</span>;
}
