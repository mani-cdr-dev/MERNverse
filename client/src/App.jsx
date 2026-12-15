import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LearningProvider } from './context/LearningContext';
import { HomePage } from './pages/Home/HomePage';
import { DashboardPage } from './pages/Dashboard/DashboardPage';
import { LearningPathsPage } from './pages/LearningPaths/LearningPathsPage';
import { CourseSyllabusPage } from './pages/CourseSyllabus/CourseSyllabusPage';
import { RoadmapPage } from './pages/Roadmap/RoadmapPage';
import { ProjectsPage } from './pages/Projects/ProjectsPage';
import { LessonReaderPage } from './pages/Lesson/LessonReaderPage';
import { NotFoundPage } from './pages/NotFound/NotFoundPage';

/**
 * Ensures every route transition starts cleanly at the top of the page.
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

/**
 * Root Application Router & Context Provider
 */
export default function App() {
  return (
    <LearningProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/learning-paths" element={<LearningPathsPage />} />
          <Route path="/learning-paths/:courseSlug" element={<CourseSyllabusPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/learn/:courseSlug/:lessonSlug" element={<LessonReaderPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </LearningProvider>
  );
}
