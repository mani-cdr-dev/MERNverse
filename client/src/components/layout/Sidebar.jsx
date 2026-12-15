import { X } from 'lucide-react';
import styles from './Sidebar.module.css';

/**
 * Reusable sidebar container.
 * Renders inline on desktop and as a slide-over drawer on mobile when controlled
 * via `isOpen` and `onClose`.
 */
export function Sidebar({
  title,
  subtitle,
  children,
  isOpen = false,
  onClose,
  position = 'left',
  ariaLabel = 'Sidebar navigation',
}) {
  return (
    <>
      {isOpen && (
        <div
          className={styles.mobileBackdrop}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        aria-label={ariaLabel}
        className={[
          styles.sidebar,
          styles[position],
          isOpen ? styles.open : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {(title || onClose) && (
          <div className={styles.header}>
            <div className={styles.titleBlock}>
              {title && <h2 className={styles.title}>{title}</h2>}
              {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            </div>
            {onClose && (
              <button
                type="button"
                className={styles.closeBtn}
                onClick={onClose}
                aria-label="Close panel"
              >
                <X size={18} />
              </button>
            )}
          </div>
        )}
        <div className={styles.content}>{children}</div>
      </aside>
    </>
  );
}
