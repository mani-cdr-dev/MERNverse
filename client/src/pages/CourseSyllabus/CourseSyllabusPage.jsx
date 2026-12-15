import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Play,
  Target,
} from 'lucide-react';
import { courseService } from '../../services/courseService';
import { useLearning } from '../../context/LearningContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { getNextIncompleteLesson } from '../../utils/lessonHelpers';
import { MainLayout } from '../../components/layout/MainLayout';
import { PageHeader } from '../../components/common/PageHeader';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { ProgressBar } from '../../components/common/ProgressBar';
import { LessonCard } from '../../components/learning/LessonCard';
import styles from './CourseSyllabusPage.module.css';

export function CourseSyllabusPage() {
  const { courseSlug } = useParams();
  const course = courseService.getCourseBySlug(courseSlug);
  const {
    completedLessonIds,
    lastViewedLesson,
    getCourseProgress,
    isLessonCompleted,
  } = useLearning();

  useDocumentTitle(course ? `${course.title} Syllabus` : 'Course Not Found');

  if (!course) {
    return (
      <MainLayout>
        <div className={`container ${styles.notFound}`}>
          <h1>Course Not Found</h1>
          <p>The requested learning path does not exist or has been moved.</p>
          <Button to="/learning-paths" variant="primary" icon={ArrowLeft}>
            Back to Learning Paths
          </Button>
        </div>
      </MainLayout>
    );
  }

  const { completedCount, totalLessons, progressPercent } =
    getCourseProgress(course);

  const resumeInThisCourse =
    lastViewedLesson?.courseSlug === course.slug
      ? courseService.findLessonById(lastViewedLesson.lessonId)
      : null;

  const targetLesson =
    resumeInThisCourse || getNextIncompleteLesson(course, completedLessonIds);

  const hasStarted = completedCount > 0 || Boolean(resumeInThisCourse);

  return (
    <MainLayout>
      <div className={`container ${styles.page}`}>
        <PageHeader
          eyebrow={`Phase ${course.order} • Course Syllabus`}
          title={course.title}
          description={course.introduction || course.description}
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Learning Paths', to: '/learning-paths' },
            { label: course.title },
          ]}
          actions={
            targetLesson && (
              <Button
                to={`/learn/${course.slug}/${targetLesson.slug}`}
                variant="primary"
                size="lg"
                icon={Play}
              >
                {hasStarted ? 'Continue Learning' : 'Start Learning'}
              </Button>
            )
          }
        >
          <div className={styles.metaStrip}>
            <div className={styles.badges}>
              <Badge variant="accent">{course.difficulty}</Badge>
              <span className={styles.metaPill}>
                <Clock size={14} aria-hidden="true" />
                {course.estimatedDuration}
              </span>
              <span className={styles.metaPill}>
                <Layers size={14} aria-hidden="true" />
                {course.modules.length} modules
              </span>
              <span className={styles.metaPill}>
                <BookOpen size={14} aria-hidden="true" />
                {totalLessons} lessons
              </span>
            </div>

            <div className={styles.progressWrap}>
              <ProgressBar
                value={progressPercent}
                label={`Course Progress (${completedCount}/${totalLessons} lessons completed)`}
                variant={progressPercent === 100 && totalLessons > 0 ? 'success' : 'accent'}
              />
            </div>
          </div>
        </PageHeader>

        {/* Objectives & Prerequisites */}
        <section className={styles.overviewGrid}>
          <div className={`${styles.infoCard} surface-card`}>
            <h2 className={styles.cardHeading}>
              <Target size={17} aria-hidden="true" />
              Learning Objectives
            </h2>
            <ul className={styles.objectivesList}>
              {course.learningObjectives.map((obj) => (
                <li key={obj}>
                  <CheckCircle2
                    size={15}
                    className={styles.objIcon}
                    aria-hidden="true"
                  />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${styles.infoCard} surface-card`}>
            <h2 className={styles.cardHeading}>Prerequisites</h2>
            <p className={styles.prereqHint}>
              Recommended foundation before starting this path:
            </p>
            <ul className={styles.prereqList}>
              {course.prerequisites.map((label, idx) => {
                const slug = course.prerequisiteSlugs?.[idx];
                return (
                  <li key={label} className={styles.prereqItem}>
                    {slug ? (
                      <Link
                        to={`/learning-paths/${slug}`}
                        className={styles.prereqLink}
                      >
                        {label} →
                      </Link>
                    ) : (
                      <span>{label}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Modules & Lessons */}
        <section className={styles.curriculumSection}>
          <div className={styles.sectionHeader}>
            <h2>Modules &amp; Lessons</h2>
            <span className={styles.countNote}>
              Click any lesson to open it in the Lesson Reader
            </span>
          </div>

          <div className={styles.moduleList}>
            {course.modules.map((mod) => {
              const modCompleted = mod.lessons.filter((les) =>
                isLessonCompleted(les.id)
              ).length;

              return (
                <div key={mod.id} className={`${styles.moduleCard} surface-card`}>
                  <div className={styles.moduleHeader}>
                    <div>
                      <h3 className={styles.moduleTitle}>{mod.title}</h3>
                      <p className={styles.moduleDesc}>{mod.description}</p>
                    </div>
                    <Badge
                      variant={
                        modCompleted === mod.lessons.length &&
                        mod.lessons.length > 0
                          ? 'success'
                          : 'default'
                      }
                      size="sm"
                    >
                      {modCompleted}/{mod.lessons.length} completed
                    </Badge>
                  </div>

                  <div className={styles.lessonsList}>
                    {mod.lessons.map((lesson) => (
                      <LessonCard
                        key={lesson.id}
                        lesson={lesson}
                        courseSlug={course.slug}
                        isCompleted={isLessonCompleted(lesson.id)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
