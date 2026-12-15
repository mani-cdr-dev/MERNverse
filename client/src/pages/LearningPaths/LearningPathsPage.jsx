import { useMemo, useState } from 'react';
import { courseService } from '../../services/courseService';
import { useLearning } from '../../context/LearningContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { MainLayout } from '../../components/layout/MainLayout';
import { PageHeader } from '../../components/common/PageHeader';
import { SearchBar } from '../../components/common/SearchBar';
import { ProgressBar } from '../../components/common/ProgressBar';
import { CourseCard } from '../../components/learning/CourseCard';
import styles from './LearningPathsPage.module.css';

const DIFFICULTY_FILTERS = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
  'Professional',
];

export function LearningPathsPage() {
  useDocumentTitle('Learning Paths');
  const [query, setQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const { overallProgress, getCourseProgress } = useLearning();

  const allCourses = courseService.getAllCourses();

  const filteredCourses = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return allCourses.filter((course) => {
      const matchesDifficulty =
        difficultyFilter === 'All' || course.difficulty === difficultyFilter;
      const matchesQuery =
        !normalized ||
        course.title.toLowerCase().includes(normalized) ||
        course.description.toLowerCase().includes(normalized) ||
        course.prerequisites.some((p) => p.toLowerCase().includes(normalized));
      return matchesDifficulty && matchesQuery;
    });
  }, [allCourses, query, difficultyFilter]);

  return (
    <MainLayout>
      <div className={`container ${styles.page}`}>
        <PageHeader
          eyebrow="Curriculum Tracks"
          title="Learning Paths"
          description="Follow a structured progression from web fundamentals to advanced production MERN architecture. Select any path to inspect its full syllabus."
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Learning Paths' }]}
        >
          <div className={styles.summaryBar}>
            <ProgressBar
              value={overallProgress.progressPercent}
              label={`Curriculum Mastery: ${overallProgress.completedCount} of ${overallProgress.totalLessons} lessons completed`}
            />
          </div>
        </PageHeader>

        <div className={styles.controls}>
          <div className={styles.searchWrap}>
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Filter paths by topic, skill, or prerequisite..."
              ariaLabel="Filter learning paths"
            />
          </div>

          <div className={styles.filters} role="group" aria-label="Filter by difficulty">
            {DIFFICULTY_FILTERS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setDifficultyFilter(level)}
                className={`${styles.filterBtn} ${
                  difficultyFilter === level ? styles.activeFilter : ''
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {filteredCourses.length > 0 ? (
          <div className={styles.grid}>
            {filteredCourses.map((course) => {
              const stats = getCourseProgress(course);
              return (
                <CourseCard
                  key={course.id}
                  course={course}
                  completedCount={stats.completedCount}
                  totalLessons={stats.totalLessons}
                  progressPercent={stats.progressPercent}
                />
              );
            })}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>No learning paths match &ldquo;{query}&rdquo;.</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
