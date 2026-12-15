import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { MainLayout } from '../../components/layout/MainLayout';
import { Button } from '../../components/common/Button';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <MainLayout>
      <div className={`container ${styles.wrapper}`}>
        <span className={styles.code}>404</span>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.message}>
          The route you requested does not exist. Explore our learning paths or
          return to the home page.
        </p>
        <div className={styles.actions}>
          <Button to="/" variant="primary" icon={ArrowLeft}>
            Back to Home
          </Button>
          <Button to="/learning-paths" variant="secondary">
            Browse Learning Paths
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}
