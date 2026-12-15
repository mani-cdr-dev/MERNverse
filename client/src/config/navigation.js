/**
 * Centralized Navigation Configuration
 *
 * Defines primary header links, footer columns, and route metadata.
 * Admin routes are intentionally omitted here until Milestone 2.
 */
export const primaryNavLinks = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Learning Paths', to: '/learning-paths' },
  { label: 'Roadmap', to: '/roadmap' },
  { label: 'Projects', to: '/projects' },
];

export const footerColumns = [
  {
    title: 'Platform',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Learner Dashboard', to: '/dashboard' },
      { label: 'Learning Paths', to: '/learning-paths' },
      { label: 'Curriculum Roadmap', to: '/roadmap' },
    ],
  },
  {
    title: 'Practice',
    links: [
      { label: 'Project Library', to: '/projects' },
      { label: 'Start Phase 1 Lesson', to: '/learn/web-foundations/how-the-web-works' },
      { label: 'HTML Fundamentals', to: '/learn/web-foundations/html-fundamentals' },
    ],
  },
  {
    title: 'Stack Focus',
    links: [
      { label: 'MongoDB & Mongoose', to: '/learning-paths/mongodb' },
      { label: 'Express.js APIs', to: '/learning-paths/express-js' },
      { label: 'React.js & Vite', to: '/learning-paths/react-js' },
      { label: 'Node.js Runtime', to: '/learning-paths/node-js' },
    ],
  },
];
