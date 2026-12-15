import { coursesData } from '../data/courses';
import { lessonContentRegistry } from '../content/lessonRegistry';
import { getAllLessons, getCourseLessons } from '../utils/lessonHelpers';

/**
 * Course & Lesson Query Service
 *
 * Abstracts data retrieval so Milestone 4 can swap static imports for REST API calls
 * without changing React components.
 */
export const courseService = {
  getAllCourses() {
    return [...coursesData].sort((a, b) => a.order - b.order);
  },

  getCourseBySlug(courseSlug) {
    return coursesData.find((course) => course.slug === courseSlug) || null;
  },

  getLessonContext(courseSlug, lessonSlug) {
    const course = this.getCourseBySlug(courseSlug);
    if (!course) return null;

    const flatLessons = getCourseLessons(course);
    const lessonMeta = flatLessons.find((item) => item.slug === lessonSlug) || null;
    if (!lessonMeta) return null;

    const module =
      course.modules.find((mod) => mod.id === lessonMeta.moduleId) || null;
    const content = lessonContentRegistry[lessonMeta.id] || null;

    return {
      course,
      module,
      lesson: lessonMeta,
      content,
    };
  },

  findLessonById(lessonId) {
    const all = getAllLessons(coursesData);
    return all.find((lesson) => lesson.id === lessonId) || null;
  },
};
