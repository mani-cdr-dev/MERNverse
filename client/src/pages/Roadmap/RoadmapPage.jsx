import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, CheckCircle2, GitBranch } from 'lucide-react';
import { roadmapStages } from '../../data/roadmap';
import { courseService } from '../../services/courseService';
import { useLearning } from '../../context/LearningContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { MainLayout } from '../../components/layout/MainLayout';
import { PageHeader } from '../../components/common/PageHeader';
import { Badge } from '../../components/common/Badge';
import { ProgressBar } from '../../components/common/ProgressBar';
import { Button } from '../../components/common/Button';
import styles from './RoadmapPage.module.css';

const stageBadgeMap = {
  Beginner: 'success',
  Intermediate: 'blue',
  Advanced: 'accent',
  Professional: 'warning',
};

export function RoadmapPage() {
  useDocumentTitle('Learning Roadmap');
  const { getCourseProgress } = useLearning();

  return (
    <MainLayout>
      <div className={`container ${styles.page}`}>
        <PageHeader
          eyebrow="Curriculum Architecture"
          title="MERN Learning Roadmap"
          description="Follow a clear dependency order from Beginner to Professional. Understand what to learn first, what unlocks next, and why each topic matters."
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Roadmap' }]}
          actions={
            <Button
              to="/learn/web-foundations/how-the-web-works"
              variant="primary"
              iconRight={ArrowRight}
            >
              Start Phase 1
            </Button>
          }
        />

        {/* Progression Ribbon */}
        <div className={styles.ribbon} aria-label="Journey stages">
          {roadmapStages.map((stage, idx) => (
            <div key={stage.id} className={styles.ribbonStep}>
              <Badge variant={stageBadgeMap[stage.stage] || 'default'}>
                {stage.order}. {stage.stage}
              </Badge>
              {idx < roadmapStages.length - 1 && (
                <ArrowRight size={15} className={styles.ribbonArrow} aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        {/* Stages Timeline */}
        <div className={styles.stages}>
          {roadmapStages.map((stage, stageIdx) => (
            <section key={stage.id} className={styles.stageBlock}>
              <div className={styles.stageHeader}>
                <div className={styles.stageTitleRow}>
                  <Badge variant={stageBadgeMap[stage.stage] || 'default'}>
                    Stage {stage.order}: {stage.stage}
                  </Badge>
                  <h2 className={styles.stageTitle}>{stage.subtitle}</h2>
                </div>
                <p className={styles.stageDesc}>{stage.description}</p>
              </div>

              <div className={styles.nodeGrid}>
                {stage.nodes.map((node) => {
                  const course = courseService.getCourseBySlug(node.courseSlug);
                  const stats = course
                    ? getCourseProgress(course)
                    : { completedCount: 0, totalLessons: 0, progressPercent: 0 };

                  return (
                    <article key={node.id} className={`${styles.nodeCard} surface-card`}>
                      <div className={styles.nodeTop}>
                        <h3 className={styles.nodeTitle}>{node.title}</h3>
                        {stats.totalLessons > 0 &&
                          stats.completedCount === stats.totalLessons && (
                            <CheckCircle2
                              size={18}
                              className={styles.doneIcon}
                              aria-label="Completed"
                            />
                          )}
                      </div>

                      {node.dependsOn.length > 0 ? (
                        <div className={styles.deps}>
                          <GitBranch size={13} aria-hidden="true" />
                          <span>Depends on: {node.dependsOn.join(', ')}</span>
                        </div>
                      ) : (
                        <div className={styles.deps}>
                          <GitBranch size={13} aria-hidden="true" />
                          <span>Starting point — no prior coding dependencies</span>
                        </div>
                      )}

                      <p className={styles.whyNext}>{node.whyNext}</p>

                      <div className={styles.topics}>
                        {node.topics.map((topic) => (
                          <Badge key={topic} variant="default" size="sm">
                            {topic}
                          </Badge>
                        ))}
                      </div>

                      {course && (
                        <div className={styles.nodeFooter}>
                          <ProgressBar
                            value={stats.progressPercent}
                            label={`${stats.completedCount}/${stats.totalLessons} lessons`}
                            size="sm"
                          />
                          <Link
                            to={`/learning-paths/${course.slug}`}
                            className={styles.syllabusLink}
                          >
                            Open Course Syllabus
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              {stageIdx < roadmapStages.length - 1 && (
                <div className={styles.connector} aria-hidden="true">
                  <ArrowDown size={18} />
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
