/**
 * Curriculum & Progress Calculation Helpers
 *
 * All course counts, progress percentages, and Prev/Next lesson links
 * are computed directly from the unified coursesData array.
 */

export function getCourseLessons(course) {
  if (!course?.modules) return [];
  return course.modules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      ...lesson,
      courseId: course.id,
      courseSlug: course.slug,
      courseTitle: course.title,
      moduleId: mod.id,
      moduleTitle: mod.title,
    }))
  );
}

export function getAllLessons(courses) {
  return courses.flatMap((course) => getCourseLessons(course));
}

export function calculateCourseProgress(course, completedLessonIds = []) {
  const lessons = getCourseLessons(course);
  const totalLessons = lessons.length;
  if (totalLessons === 0) {
    return { completedCount: 0, totalLessons: 0, progressPercent: 0 };
  }
  const completedSet = new Set(completedLessonIds);
  const completedCount = lessons.filter((les) => completedSet.has(les.id)).length;
  const progressPercent = Math.round((completedCount / totalLessons) * 100);
  return { completedCount, totalLessons, progressPercent };
}

export function calculateOverallProgress(courses, completedLessonIds = []) {
  const allLessons = getAllLessons(courses);
  const totalLessons = allLessons.length;
  if (totalLessons === 0) {
    return { completedCount: 0, totalLessons: 0, progressPercent: 0 };
  }
  const completedSet = new Set(completedLessonIds);
  const completedCount = allLessons.filter((les) => completedSet.has(les.id)).length;
  const progressPercent = Math.round((completedCount / totalLessons) * 100);
  return { completedCount, totalLessons, progressPercent };
}

export function getAdjacentLessons(course, lessonSlug) {
  const lessons = getCourseLessons(course);
  const currentIndex = lessons.findIndex((item) => item.slug === lessonSlug);
  if (currentIndex === -1) {
    return { prevLesson: null, nextLesson: null };
  }
  return {
    prevLesson: currentIndex > 0 ? lessons[currentIndex - 1] : null,
    nextLesson:
      currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null,
  };
}

export function getNextIncompleteLesson(course, completedLessonIds = []) {
  const lessons = getCourseLessons(course);
  const completedSet = new Set(completedLessonIds);
  return lessons.find((lesson) => !completedSet.has(lesson.id)) || lessons[0] || null;
}
