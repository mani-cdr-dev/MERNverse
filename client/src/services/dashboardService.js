import { learnerMockProfile } from '../data/dashboardMock';
import { courseService } from './courseService';
import {
  calculateCourseProgress,
  calculateOverallProgress,
  getAllLessons,
} from '../utils/lessonHelpers';
import { formatRelativeTime } from '../utils/formatters';

/**
 * Dashboard Aggregation Service
 *
 * Computes all Dashboard metrics dynamically from the unified curriculum
 * and current LearningContext state.
 */
export const dashboardService = {
  buildDashboardData(progressState) {
    const courses = courseService.getAllCourses();
    const completedIds = progressState.completedLessonIds || [];
    const completedSet = new Set(completedIds);

    const overall = calculateOverallProgress(courses, completedIds);
    const allLessons = getAllLessons(courses);

    const courseProgressList = courses.map((course) => ({
      course,
      ...calculateCourseProgress(course, completedIds),
    }));

    const completedCoursesCount = courseProgressList.filter(
      (item) => item.totalLessons > 0 && item.completedCount === item.totalLessons
    ).length;

    // Resolve Continue Learning target: last viewed lesson, or first lesson in Phase 1
    let continueLesson = null;
    if (progressState.lastViewedLesson) {
      const found = courseService.findLessonById(
        progressState.lastViewedLesson.lessonId
      );
      if (found) {
        continueLesson = found;
      }
    }
    if (!continueLesson) {
      continueLesson = allLessons[0] || null;
    }

    // Recently viewed enriched with current lesson metadata
    const recentlyViewed = (progressState.recentlyViewedLessons || [])
      .map((item) => courseService.findLessonById(item.lessonId))
      .filter(Boolean);

    // Recommended next lessons: first up to 3 incomplete lessons (prioritizing full-content lessons first, then curriculum order)
    const incompleteLessons = allLessons.filter((les) => !completedSet.has(les.id));
    const recommendedNext = incompleteLessons
      .sort((a, b) => Number(b.hasFullContent) - Number(a.hasFullContent))
      .slice(0, 3);

    const activityFeed = (progressState.activityLog || []).map((entry) => ({
      ...entry,
      timestampLabel: formatRelativeTime(entry.createdAt),
    }));

    return {
      learnerProfile: learnerMockProfile,
      overall,
      completedCoursesCount,
      totalCoursesCount: courses.length,
      continueLesson,
      recentlyViewed,
      recommendedNext,
      courseProgressList,
      activityFeed,
    };
  },
};
