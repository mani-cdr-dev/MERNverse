import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { Badge } from '../common/Badge';
import styles from './LessonCard.module.css';

const difficultyVariantMap = {
  Beginner: 'success',
  Intermediate: 'blue',
  Advanced: 'accent',
};

/**
 * Reusable lesson row/card for Course Syllabus and Dashboard lists.
 */
export function LessonCard({
  lesson,
  courseSlug,
  courseTitle,
  moduleTitle,
  isCompleted = false,
  compact = false,
}) {
  const targetUrl = `/learn/${courseSlug}/${lesson.slug}`;
  const difficultyVariant = difficultyVariantMap[lesson.difficulty] || 'default';

  return (
    <Link
      to={targetUrl}
      className={`${styles.card} ${compact ? styles.compact : ''} ${
        isCompleted ? styles.completedCard : ''
      }`}
    >
      <div className={styles.left}>
        <span
          className={`${styles.statusIcon} ${isCompleted ? styles.done : ''}`}
          aria-label={isCompleted ? 'Completed' : 'Not completed'}
        >
          {isCompleted ? <CheckCircle2 size={18} /> : <Circle size={18} />}
        </span>

        <div className={styles.info}>
          {(courseTitle || moduleTitle) && (
            <div className={styles.context}>
              {courseTitle && <span>{courseTitle}</span>}
              {courseTitle && moduleTitle && <span>•</span>}
              {moduleTitle && <span>{moduleTitle}</span>}
            </div>
          )}
          <div className={styles.titleRow}>
            <span className={styles.title}>{lesson.title}</span>
            {lesson.hasFullContent && (
              <Badge variant="accent" size="sm">
                Full Lesson
              </Badge>
            )}
          </div>
          {!compact && lesson.summary && (
            <p className={styles.summary}>{lesson.summary}</p>
          )}
        </div>
      </div>

      <div className={styles.right}>
        <Badge variant={difficultyVariant} size="sm">
          {lesson.difficulty}
        </Badge>
        <span className={styles.duration}>
          <Clock size={13} aria-hidden="true" />
          {lesson.estimatedReadingTime}
        </span>
        <ArrowRight size={15} className={styles.arrow} aria-hidden="true" />
      </div>
    </Link>
  );
}
