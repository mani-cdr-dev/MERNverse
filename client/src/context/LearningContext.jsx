import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { progressService } from '../services/progressService';
import {
  calculateCourseProgress,
  calculateOverallProgress,
} from '../utils/lessonHelpers';
import { courseService } from '../services/courseService';

const LearningContext = createContext(null);

/**
 * Provides reactive learner progress state synchronized with progressService.
 * Only explicit learner actions modify lesson completion.
 */
export function LearningProvider({ children }) {
  const [progressState, setProgressState] = useState(() =>
    progressService.getState()
  );

  const recordLessonView = useCallback((lessonRef) => {
    const updated = progressService.recordLessonView(lessonRef);
    setProgressState(updated);
  }, []);

  const toggleLessonComplete = useCallback((lessonMeta) => {
    const updated = progressService.toggleLessonComplete(lessonMeta);
    setProgressState(updated);
  }, []);

  const resetProgress = useCallback(() => {
    const updated = progressService.resetProgress();
    setProgressState(updated);
  }, []);

  const isLessonCompleted = useCallback(
    (lessonId) => progressState.completedLessonIds.includes(lessonId),
    [progressState.completedLessonIds]
  );

  const getCourseProgress = useCallback(
    (course) =>
      calculateCourseProgress(course, progressState.completedLessonIds),
    [progressState.completedLessonIds]
  );

  const overallProgress = useMemo(() => {
    const courses = courseService.getAllCourses();
    return calculateOverallProgress(courses, progressState.completedLessonIds);
  }, [progressState.completedLessonIds]);

  const value = useMemo(
    () => ({
      progressState,
      completedLessonIds: progressState.completedLessonIds,
      lastViewedLesson: progressState.lastViewedLesson,
      recentlyViewedLessons: progressState.recentlyViewedLessons,
      activityLog: progressState.activityLog,
      overallProgress,
      recordLessonView,
      toggleLessonComplete,
      resetProgress,
      isLessonCompleted,
      getCourseProgress,
    }),
    [
      progressState,
      overallProgress,
      recordLessonView,
      toggleLessonComplete,
      resetProgress,
      isLessonCompleted,
      getCourseProgress,
    ]
  );

  return (
    <LearningContext.Provider value={value}>
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning must be used within a LearningProvider');
  }
  return ctx;
}
