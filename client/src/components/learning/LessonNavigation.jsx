import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import styles from './LessonNavigation.module.css';

/**
 * Previous and Next lesson navigation cards displayed at the bottom of a lesson.
 */
export function LessonNavigation({ prevLesson, nextLesson, courseSlug }) {
  return (
    <nav aria-label="Lesson pagination" className={styles.nav}>
      {prevLesson ? (
        <Link
          to={`/learn/${prevLesson.courseSlug}/${prevLesson.slug}`}
          className={styles.card}
        >
          <span className={styles.direction}>
            <ArrowLeft size={14} aria-hidden="true" />
            Previous Lesson
          </span>
          <span className={styles.title}>{prevLesson.title}</span>
          <span className={styles.meta}>{prevLesson.moduleTitle}</span>
        </Link>
      ) : (
        <Link to={`/learning-paths/${courseSlug}`} className={styles.card}>
          <span className={styles.direction}>
            <BookOpen size={14} aria-hidden="true" />
            Course Overview
          </span>
          <span className={styles.title}>Back to Course Syllabus</span>
          <span className={styles.meta}>View all modules &amp; objectives</span>
        </Link>
      )}

      {nextLesson ? (
        <Link
          to={`/learn/${nextLesson.courseSlug}/${nextLesson.slug}`}
          className={`${styles.card} ${styles.next}`}
        >
          <span className={styles.direction}>
            Next Lesson
            <ArrowRight size={14} aria-hidden="true" />
          </span>
          <span className={styles.title}>{nextLesson.title}</span>
          <span className={styles.meta}>{nextLesson.moduleTitle}</span>
        </Link>
      ) : (
        <Link
          to={`/learning-paths/${courseSlug}`}
          className={`${styles.card} ${styles.next}`}
        >
          <span className={styles.direction}>
            Syllabus
            <ArrowRight size={14} aria-hidden="true" />
          </span>
          <span className={styles.title}>Back to Course Syllabus</span>
          <span className={styles.meta}>Review your course progress</span>
        </Link>
      )}
    </nav>
  );
}
