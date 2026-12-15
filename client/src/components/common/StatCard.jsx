import styles from './StatCard.module.css';

/**
 * Compact metric card used on Dashboard and overview sections.
 */
export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  accent = 'purple',
}) {
  return (
    <div className={`${styles.card} surface-card`}>
      <div className={styles.top}>
        <span className={styles.label}>{label}</span>
        {Icon && (
          <span className={`${styles.iconBox} ${styles[accent]}`}>
            <Icon size={17} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className={styles.value}>{value}</div>
      {hint && <div className={styles.hint}>{hint}</div>}
    </div>
  );
}
