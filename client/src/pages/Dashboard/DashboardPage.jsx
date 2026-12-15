import {
  Award,
  BookCheck,
  BookOpen,
  Compass,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { brandConfig } from '../../config/brand';
import { useLearning } from '../../context/LearningContext';
import { dashboardService } from '../../services/dashboardService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { MainLayout } from '../../components/layout/MainLayout';
import { PageHeader } from '../../components/common/PageHeader';
import { StatCard } from '../../components/common/StatCard';
import { ProgressBar } from '../../components/common/ProgressBar';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { LessonCard } from '../../components/learning/LessonCard';
import { ActivityFeed } from '../../components/dashboard/ActivityFeed';
import styles from './DashboardPage.module.css';

export function DashboardPage() {
  useDocumentTitle('Learner Dashboard');
  const { progressState, isLessonCompleted, resetProgress } = useLearning();
  const data = dashboardService.buildDashboardData(progressState);

  const {
    learnerProfile,
    overall,
    completedCoursesCount,
    totalCoursesCount,
    continueLesson,
    recentlyViewed,
    recommendedNext,
    courseProgressList,
    activityFeed,
  } = data;

  return (
    <MainLayout>
      <div className={`container ${styles.page}`}>
        <PageHeader
          eyebrow={`${brandConfig.name} Workspace`}
          title={`Welcome back, ${learnerProfile.displayName}`}
          description={`${learnerProfile.trackTitle} — track your conceptual mastery, resume lessons, and inspect path progress.`}
          actions={
            <>
              <Button to="/learning-paths" variant="primary" size="md" icon={Compass}>
                Browse Paths
              </Button>
              {overall.completedCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  icon={RotateCcw}
                  onClick={resetProgress}
                >
                  Reset Progress
                </Button>
              )}
            </>
          }
        >
          <div className={styles.overallBox}>
            <ProgressBar
              value={overall.progressPercent}
              label={`Overall Curriculum Progress (${overall.completedCount} of ${overall.totalLessons} lessons completed)`}
              variant={overall.progressPercent === 100 ? 'success' : 'accent'}
            />
          </div>
        </PageHeader>

        {/* Learning Statistics */}
        <section className={styles.statsGrid} aria-label="Learning statistics">
          <StatCard
            label="Overall Progress"
            value={`${overall.progressPercent}%`}
            hint="Calculated dynamically from completed lessons"
            icon={Sparkles}
            accent="purple"
          />
          <StatCard
            label="Completed Lessons"
            value={overall.completedCount}
            hint={`Out of ${overall.totalLessons} curriculum lessons`}
            icon={BookCheck}
            accent="green"
          />
          <StatCard
            label="Total Available Lessons"
            value={overall.totalLessons}
            hint={`Across ${totalCoursesCount} structured paths`}
            icon={BookOpen}
            accent="blue"
          />
          <StatCard
            label="Paths Completed"
            value={`${completedCoursesCount} / ${totalCoursesCount}`}
            hint="Complete every lesson in a path to finish it"
            icon={Award}
            accent="neutral"
          />
        </section>

        {/* Continue Learning + Recent Activity */}
        <div className={styles.twoCol}>
          <section className={styles.stackCol}>
            <div className={`${styles.continueCard} surface-card`}>
              <div className={styles.sectionTop}>
                <Badge variant="accent" size="sm">
                  Continue Learning
                </Badge>
                {continueLesson && (
                  <span className={styles.metaText}>
                    {continueLesson.estimatedReadingTime}
                  </span>
                )}
              </div>

              {continueLesson ? (
                <>
                  <div>
                    <p className={styles.continueCourse}>
                      {continueLesson.courseTitle} • {continueLesson.moduleTitle}
                    </p>
                    <h2 className={styles.continueTitle}>{continueLesson.title}</h2>
                    <p className={styles.continueSummary}>{continueLesson.summary}</p>
                  </div>
                  <div className={styles.continueActions}>
                    <Button
                      to={`/learn/${continueLesson.courseSlug}/${continueLesson.slug}`}
                      variant="primary"
                      size="md"
                      icon={Play}
                    >
                      {progressState.lastViewedLesson
                        ? 'Resume Lesson'
                        : 'Start First Lesson'}
                    </Button>
                    <Button
                      to={`/learning-paths/${continueLesson.courseSlug}`}
                      variant="secondary"
                      size="md"
                    >
                      View Syllabus
                    </Button>
                  </div>
                </>
              ) : (
                <p className={styles.emptyText}>No lessons available yet.</p>
              )}
            </div>

            {/* Recently Viewed Lessons */}
            <div className={`${styles.panel} surface-card`}>
              <div className={styles.panelHeader}>
                <h2 className={styles.panelTitle}>Recently Viewed Lessons</h2>
                <span className={styles.panelCount}>{recentlyViewed.length}</span>
              </div>

              {recentlyViewed.length > 0 ? (
                <div className={styles.lessonList}>
                  {recentlyViewed.map((lesson) => (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      courseSlug={lesson.courseSlug}
                      courseTitle={lesson.courseTitle}
                      isCompleted={isLessonCompleted(lesson.id)}
                      compact
                    />
                  ))}
                </div>
              ) : (
                <p className={styles.emptyBox}>
                  You haven&apos;t opened a lesson yet. Start with{' '}
                  <Link
                    to="/learn/web-foundations/how-the-web-works"
                    className={styles.inlineLink}
                  >
                    How the Web Works
                  </Link>
                  .
                </p>
              )}
            </div>

            {/* Recommended Next Lessons */}
            <div className={`${styles.panel} surface-card`}>
              <div className={styles.panelHeader}>
                <h2 className={styles.panelTitle}>Recommended Next Lessons</h2>
              </div>
              <div className={styles.lessonList}>
                {recommendedNext.map((lesson) => (
                  <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    courseSlug={lesson.courseSlug}
                    courseTitle={lesson.courseTitle}
                    moduleTitle={lesson.moduleTitle}
                    isCompleted={isLessonCompleted(lesson.id)}
                    compact
                  />
                ))}
              </div>
            </div>
          </section>

          <aside className={styles.sideCol}>
            {/* Learning Paths Progress */}
            <div className={`${styles.panel} surface-card`}>
              <div className={styles.panelHeader}>
                <h2 className={styles.panelTitle}>Learning Paths</h2>
                <Link to="/learning-paths" className={styles.viewAll}>
                  All paths
                </Link>
              </div>
              <div className={styles.pathList}>
                {courseProgressList.map(
                  ({ course, completedCount, totalLessons, progressPercent }) => (
                    <Link
                      key={course.id}
                      to={`/learning-paths/${course.slug}`}
                      className={styles.pathItem}
                    >
                      <div className={styles.pathTop}>
                        <span className={styles.pathTitle}>
                          {course.order}. {course.title}
                        </span>
                        <span className={styles.pathCounts}>
                          {completedCount}/{totalLessons}
                        </span>
                      </div>
                      <ProgressBar
                        value={progressPercent}
                        showPercentage={false}
                        size="sm"
                        variant={
                          progressPercent === 100 && totalLessons > 0
                            ? 'success'
                            : 'accent'
                        }
                      />
                    </Link>
                  )
                )}
              </div>
            </div>

            {/* Recent Activity */}
            <div className={`${styles.panel} surface-card`}>
              <div className={styles.panelHeader}>
                <h2 className={styles.panelTitle}>Recent Activity</h2>
              </div>
              <ActivityFeed items={activityFeed} />
            </div>
          </aside>
        </div>
      </div>
    </MainLayout>
  );
}
