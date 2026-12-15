/**
 * Learner Progress Persistence Service (Milestone 1: localStorage)
 *
 * Guarantees:
 * - Viewing a lesson updates `lastViewedLesson` and `recentlyViewedLessons`,
 *   NEVER `completedLessonIds`.
 * - Only explicit completion toggles update `completedLessonIds`.
 */
const STORAGE_KEY = 'mernverse_learning_progress_v1';
const MAX_RECENT_ITEMS = 6;
const MAX_ACTIVITY_ITEMS = 8;

const DEFAULT_STATE = {
  completedLessonIds: [],
  lastViewedLesson: null,
  recentlyViewedLessons: [],
  activityLog: [],
};

function safeReadStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      lastViewedLesson: parsed.lastViewedLesson || null,
      recentlyViewedLessons: Array.isArray(parsed.recentlyViewedLessons)
        ? parsed.recentlyViewedLessons
        : [],
      activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog : [],
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function safeWriteStorage(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export const progressService = {
  getState() {
    return safeReadStorage();
  },

  /**
   * Records a lesson view without marking the lesson completed.
   */
  recordLessonView(lessonRef) {
    if (!lessonRef?.lessonId || !lessonRef?.courseSlug || !lessonRef?.lessonSlug) {
      return safeReadStorage();
    }

    const current = safeReadStorage();
    const now = new Date().toISOString();

    const entry = {
      lessonId: lessonRef.lessonId,
      courseSlug: lessonRef.courseSlug,
      lessonSlug: lessonRef.lessonSlug,
      title: lessonRef.title,
      courseTitle: lessonRef.courseTitle,
      viewedAt: now,
    };

    const filteredRecent = current.recentlyViewedLessons.filter(
      (item) => item.lessonId !== lessonRef.lessonId
    );
    const recentlyViewedLessons = [entry, ...filteredRecent].slice(0, MAX_RECENT_ITEMS);

    // Avoid spamming duplicate consecutive "viewed" activity entries
    const latestActivity = current.activityLog[0];
    const isDuplicateRecentView =
      latestActivity &&
      latestActivity.type === 'viewed' &&
      latestActivity.lessonId === lessonRef.lessonId;

    const activityLog = isDuplicateRecentView
      ? current.activityLog
      : [
          {
            id: `act-${Date.now()}`,
            type: 'viewed',
            lessonId: lessonRef.lessonId,
            message: `Opened "${lessonRef.title}" in ${lessonRef.courseTitle}`,
            createdAt: now,
          },
          ...current.activityLog,
        ].slice(0, MAX_ACTIVITY_ITEMS);

    const nextState = {
      ...current,
      lastViewedLesson: entry,
      recentlyViewedLessons,
      activityLog,
    };

    safeWriteStorage(nextState);
    return nextState;
  },

  /**
   * Explicitly toggles completion status for a lesson ID.
   */
  toggleLessonComplete(lessonMeta) {
    const current = safeReadStorage();
    const exists = current.completedLessonIds.includes(lessonMeta.id);
    const now = new Date().toISOString();

    const completedLessonIds = exists
      ? current.completedLessonIds.filter((id) => id !== lessonMeta.id)
      : [...current.completedLessonIds, lessonMeta.id];

    const activityLog = [
      {
        id: `act-${Date.now()}`,
        type: exists ? 'viewed' : 'completed',
        lessonId: lessonMeta.id,
        message: exists
          ? `Marked "${lessonMeta.title}" as incomplete`
          : `Completed "${lessonMeta.title}"`,
        createdAt: now,
      },
      ...current.activityLog,
    ].slice(0, MAX_ACTIVITY_ITEMS);

    const nextState = {
      ...current,
      completedLessonIds,
      activityLog,
    };

    safeWriteStorage(nextState);
    return nextState;
  },

  resetProgress() {
    const nextState = {
      ...DEFAULT_STATE,
      activityLog: [
        {
          id: `act-${Date.now()}`,
          type: 'reset',
          message: 'Reset local learning progress',
          createdAt: new Date().toISOString(),
        },
      ],
    };
    safeWriteStorage(nextState);
    return nextState;
  },
};
