import { useEffect, useState } from 'react';

/**
 * Calculates vertical scroll reading progress (0-100%) inside a target container ref.
 */
export function useReadingProgress(targetRef) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const el = targetRef?.current;
      if (!el) {
        setProgress(0);
        return;
      }

      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight * 0.65;
      if (totalScrollable <= 0) {
        setProgress(100);
        return;
      }

      const scrolled = Math.max(0, 96 - rect.top);
      const pct = Math.min(100, Math.max(0, Math.round((scrolled / totalScrollable) * 100)));
      setProgress(pct);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [targetRef]);

  return progress;
}
