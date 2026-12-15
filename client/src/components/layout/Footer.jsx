import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { brandConfig } from '../../config/brand';
import { footerColumns } from '../../config/navigation';
import styles from './Footer.module.css';

/**
 * Global site footer configured dynamically via brandConfig and navigation.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandCol}>
          <Link to="/" className={styles.brand}>
            <span className={styles.logoMark} aria-hidden="true">
              <Layers size={16} />
            </span>
            <span>{brandConfig.name}</span>
          </Link>
          <p className={styles.tagline}>{brandConfig.tagline}</p>
          <p className={styles.description}>{brandConfig.description}</p>
        </div>

        <div className={styles.columns}>
          {footerColumns.map((column) => (
            <div key={column.title} className={styles.column}>
              <h3 className={styles.columnTitle}>{column.title}</h3>
              <ul className={styles.linkList}>
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.copyright}>
          © {brandConfig.copyrightYear} {brandConfig.name}. {brandConfig.versionLabel}.
        </p>
        <div className={styles.socials}>
          {brandConfig.socialLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
