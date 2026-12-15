import { useEffect } from 'react';
import { brandConfig } from '../config/brand';

/**
 * Sets the browser document title dynamically using centralized brandConfig.
 */
export function useDocumentTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} | ${brandConfig.name}`
      : `${brandConfig.name} — ${brandConfig.tagline}`;
  }, [pageTitle]);
}
