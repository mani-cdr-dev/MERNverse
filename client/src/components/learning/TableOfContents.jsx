import styles from './TableOfContents.module.css';

/**
 * Right-rail Table of Contents for Lesson Reader.
 * Highlights the currently visible section via `activeId`.
 */
export function TableOfContents({ items = [], activeId, onNavigate }) {
  if (!items.length) return null;

  const handleClick = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (onNavigate) {
      onNavigate(id);
    }
  };

  return (
    <nav aria-label="On this page" className={styles.nav}>
      <h3 className={styles.heading}>Table of Contents</h3>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                className={`${styles.link} ${isActive ? styles.active : ''}`}
              >
                <span className={styles.index}>{index + 1}.</span>
                <span className={styles.label}>{item.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
