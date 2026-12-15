import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Layers } from 'lucide-react';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import styles from './CourseCard.module.css';

const difficultyVariantMap = {
  Beginner: 'success',
  Intermediate: 'blue',
  Advanced: 'accent',
  Professional: 'warning',
};

/**
 * Displays a Learning Path card linking to its dedicated Course Syllabus page.
 */
export function CourseCard({
  course,
  completedCount = 0,
  totalLessons = 0,
  progressPercent = 0,
}) {
  const badgeVariant = difficultyVariantMap[course.difficulty] || 'default';
  const moduleCount = course.modules ? course.modules.length : 0;

  return (
    <Link
      to={`/learning-paths/${course.slug}`}
      className={`${styles.card} surface-card`}
    >
      <div className={styles.top}>
        <Badge variant="default" size="sm">
          Phase {course.order}
        </Badge>
        <Badge variant={badgeVariant} size="sm">
          {course.difficulty}
        </Badge>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{course.title}</h3>
        <p className={styles.description}>{course.description}</p>
      </div>

      {course.prerequisites?.length > 0 && (
        <div className={styles.prereqs}>
          <span className={styles.prereqLabel}>Prerequisites:</span>
          <span className={styles.prereqText}>
            {course.prerequisites.join(', ')}
          </span>
        </div>
      )}

      <div className={styles.meta}>
        <span className={styles.metaItem}>
          <Layers size={14} aria-hidden="true" />
          {moduleCount} modules
        </span>
        <span className={styles.metaItem}>
          <BookOpen size={14} aria-hidden="true" />
          {totalLessons} lessons
        </span>
        <span className={styles.metaItem}>
          <Clock size={14} aria-hidden="true" />
          {course.estimatedDuration}
        </span>
      </div>

      <div className={styles.progressBox}>
        <ProgressBar
          value={progressPercent}
          label={`${completedCount} of ${totalLessons} completed`}
          size="sm"
          variant={progressPercent === 100 && totalLessons > 0 ? 'success' : 'accent'}
        />
      </div>

      <div className={styles.footer}>
        <span>View Course Syllabus</span>
        <ArrowRight size={15} className={styles.arrow} aria-hidden="true" />
      </div>
    </Link>
  );
}
