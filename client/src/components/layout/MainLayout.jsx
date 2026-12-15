import { Navbar } from './Navbar';
import { Footer } from './Footer';
import styles from './MainLayout.module.css';

/**
 * Shared layout shell wrapping standard pages with Navbar and Footer.
 */
export function MainLayout({ children, hideFooter = false }) {
  return (
    <div className={styles.shell}>
      <Navbar />
      <main className={styles.main}>{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
}
