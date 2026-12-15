import { Clock, FolderGit2, Target } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import styles from './ProjectCard.module.css';

const difficultyVariantMap = {
  Beginner: 'success',
  Intermediate: 'blue',
  Advanced: 'accent',
  Capstone: 'warning',
};

/**
 * Reusable project card for the Projects library and Home showcase.
 */
export function ProjectCard({ project, onInspect }) {
  const badgeVariant = difficultyVariantMap[project.difficulty] || 'default';

  return (
    <article className={`${styles.card} surface-card`}>
      <div className={styles.top}>
        <span className={styles.iconWrap} aria-hidden="true">
          <FolderGit2 size={18} />
        </span>
        <Badge variant={badgeVariant} size="sm">
          {project.difficulty}
        </Badge>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
      </div>

      <div className={styles.stack}>
        {project.techStack.map((tech) => (
          <Badge key={tech} variant="default" size="sm">
            {tech}
          </Badge>
        ))}
      </div>

      {project.objectives?.length > 0 && (
        <div className={styles.objectives}>
          <div className={styles.objectivesHeading}>
            <Target size={13} aria-hidden="true" />
            <span>Key Objectives</span>
          </div>
          <ul className={styles.objectivesList}>
            {project.objectives.slice(0, 2).map((obj) => (
              <li key={obj}>{obj}</li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.footer}>
        <span className={styles.duration}>
          <Clock size={14} aria-hidden="true" />
          {project.estimatedTime}
        </span>
        {onInspect && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onInspect(project)}
          >
            View Details
          </Button>
        )}
      </div>
    </article>
  );
}
