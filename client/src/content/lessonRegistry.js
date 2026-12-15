import { howTheWebWorksLesson } from './courses/web-foundations/how-the-web-works';
import { htmlFundamentalsLesson } from './courses/web-foundations/html-fundamentals';

/**
 * Lesson Content Registry
 *
 * Maps stable lesson IDs from src/data/courses.js to their full
 * 23-section educational content objects.
 */
export const lessonContentRegistry = {
  [howTheWebWorksLesson.lessonId]: howTheWebWorksLesson,
  [htmlFundamentalsLesson.lessonId]: htmlFundamentalsLesson,
};
