import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Layers, Menu, X } from 'lucide-react';
import { brandConfig } from '../../config/brand';
import { primaryNavLinks } from '../../config/navigation';
import { Button } from '../common/Button';
import styles from './Navbar.module.css';

/**
 * Primary top navigation bar with responsive mobile drawer.
 * Reads brand identity and link definitions from centralized config.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand}>
          <span className={styles.logoMark} aria-hidden="true">
            <Layers size={18} />
          </span>
          <span className={styles.brandName}>{brandConfig.logo.text}</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {primaryNavLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Button
            to="/learning-paths"
            variant="primary"
            size="sm"
            iconRight={ArrowRight}
            className={styles.desktopCta}
          >
            Start Learning
          </Button>
          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles.mobileDrawer}>
          <nav className={styles.mobileNav} aria-label="Mobile navigation">
            {primaryNavLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `${styles.mobileLink} ${isActive ? styles.mobileActive : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className={styles.mobileCta}>
              <Button
                to="/learning-paths"
                variant="primary"
                size="md"
                fullWidth
                iconRight={ArrowRight}
              >
                Start Learning
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
