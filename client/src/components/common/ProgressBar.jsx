import styles from './ProgressBar.module.css';

/**
 * Accessible horizontal progress indicator.
 */
export function ProgressBar({
  value = 0,
  label,
  showPercentage = true,
  size = 'md',
  variant = 'accent',
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div className={styles.wrapper}>
      {(label || showPercentage) && (
        <div className={styles.header}>
          {label && <span className={styles.label}>{label}</span>}
          {showPercentage && <span className={styles.percent}>{clamped}%</span>}
        </div>
      )}
      <div
        className={`${styles.track} ${styles[size]}`}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Learning progress'}
      >
        <div
          className={`${styles.fill} ${styles[variant]}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
