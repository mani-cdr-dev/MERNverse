import { CheckCircle2, Eye, RotateCcw } from 'lucide-react';
import styles from './ActivityFeed.module.css';

const iconMap = {
  completed: CheckCircle2,
  viewed: Eye,
  reset: RotateCcw,
};

/**
 * Displays recent learner activity on the Dashboard.
 */
export function ActivityFeed({ items = [] }) {
  if (!items.length) {
    return (
      <div className={styles.empty}>
        No recent activity yet. Open a lesson to begin tracking your progress.
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {items.map((item) => {
        const Icon = iconMap[item.type] || Eye;
        return (
          <li key={item.id} className={styles.item}>
            <span
              className={`${styles.icon} ${
                item.type === 'completed' ? styles.completed : ''
              }`}
            >
              <Icon size={15} aria-hidden="true" />
            </span>
            <div className={styles.body}>
              <p className={styles.message}>{item.message}</p>
              <span className={styles.time}>{item.timestampLabel}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
