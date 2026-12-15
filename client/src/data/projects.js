/**
 * Planned Real-World Projects Library
 */
export const projectsData = [
  {
    id: 'proj-portfolio',
    slug: 'personal-portfolio',
    title: 'Personal Developer Portfolio',
    description:
      'Design and build a responsive, accessible developer portfolio showcasing projects, skills, and clean semantic HTML/CSS architecture.',
    difficulty: 'Beginner',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    estimatedTime: '8 hours',
    prerequisites: ['Web Development Foundations'],
    objectives: [
      'Build a mobile-first layout using CSS Grid, Flexbox, and CSS custom properties.',
      'Structure semantic landmarks and accessible keyboard navigation.',
      'Add interactive filtering and form validation with vanilla JavaScript.',
    ],
    deliverables: [
      'Responsive multi-section site',
      'Clean CSS variable theme system',
      'Deployed static build',
    ],
  },
  {
    id: 'proj-task-manager',
    slug: 'task-manager',
    title: 'Interactive Task Manager',
    description:
      'Build a structured task and priority workspace with status filters, search, due dates, and persistent browser state.',
    difficulty: 'Beginner',
    techStack: ['React.js', 'Vite', 'Vanilla CSS', 'localStorage'],
    estimatedTime: '12 hours',
    prerequisites: ['JavaScript', 'React.js'],
    objectives: [
      'Manage complex array state updates immutably in React.',
      'Build reusable form, filter, and modal components.',
      'Persist state across reloads using custom React hooks.',
    ],
    deliverables: [
      'Create, edit, complete, and filter tasks',
      'Persistent client-side state',
      'Accessible keyboard interactions',
    ],
  },
  {
    id: 'proj-github-finder',
    slug: 'github-profile-finder',
    title: 'GitHub Profile Finder',
    description:
      'Search developer profiles and repositories via the GitHub REST API with debounced queries, loading skeletons, and rate-limit error states.',
    difficulty: 'Beginner',
    techStack: ['React.js', 'Fetch API', 'REST APIs', 'CSS Modules'],
    estimatedTime: '10 hours',
    prerequisites: ['Web Development Foundations', 'React.js'],
    objectives: [
      'Handle async loading, empty, and API error states cleanly.',
      'Cancel stale requests and debounce user search input.',
      'Format repository statistics and language breakdowns.',
    ],
    deliverables: [
      'Live GitHub user lookup',
      'Repository cards with sort options',
      'Graceful API error handling',
    ],
  },
  {
    id: 'proj-auth-system',
    slug: 'authentication-system',
    title: 'Secure Authentication System',
    description:
      'Implement end-to-end user registration, password hashing, JWT access/refresh tokens, protected routes, and role verification.',
    difficulty: 'Intermediate',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'bcrypt'],
    estimatedTime: '16 hours',
    prerequisites: ['Express.js', 'MongoDB'],
    objectives: [
      'Hash passwords securely using bcrypt salts.',
      'Issue and verify signed JWTs via Express middleware.',
      'Enforce server-side role authorization without trusting client payloads.',
    ],
    deliverables: [
      'Auth REST API with validation',
      'Protected route middleware',
      'React login & session flow',
    ],
  },
  {
    id: 'proj-blog-app',
    slug: 'blog-application',
    title: 'Technical Blog & CMS Platform',
    description:
      'Create a full-stack publishing platform with Markdown articles, tag filtering, drafts vs published states, and author controls.',
    difficulty: 'Intermediate',
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    estimatedTime: '20 hours',
    prerequisites: ['Full-stack MERN Development'],
    objectives: [
      'Model relational author-to-article references in Mongoose.',
      'Implement server-side pagination, search, and tag filtering.',
      'Separate public reading endpoints from authenticated author CRUD.',
    ],
    deliverables: [
      'Public article reader with slugs',
      'Author draft/publish editor',
      'Paginated REST API',
    ],
  },
  {
    id: 'proj-ecommerce',
    slug: 'ecommerce-application',
    title: 'Full-Stack E-Commerce Store',
    description:
      'Build a product catalog, cart management, checkout workflow, order history, and inventory-aware backend API.',
    difficulty: 'Advanced',
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
    estimatedTime: '32 hours',
    prerequisites: ['Full-stack MERN Development'],
    objectives: [
      'Calculate order totals and validate stock exclusively on the server.',
      'Use MongoDB aggregation pipelines for catalog filtering and sales stats.',
      'Manage synchronized cart state across guest and authenticated sessions.',
    ],
    deliverables: [
      'Catalog search & category filters',
      'Server-validated checkout flow',
      'Order tracking & admin inventory panel',
    ],
  },
  {
    id: 'proj-realtime-chat',
    slug: 'realtime-chat-application',
    title: 'Real-Time Chat & Rooms App',
    description:
      'Engineer instant bidirectional messaging with rooms, typing indicators, online presence, and persisted message history.',
    difficulty: 'Advanced',
    techStack: ['Socket.io', 'Node.js', 'Express.js', 'MongoDB', 'React.js'],
    estimatedTime: '24 hours',
    prerequisites: ['Advanced MERN Development'],
    objectives: [
      'Authenticate WebSocket connections alongside REST endpoints.',
      'Broadcast room events efficiently without duplicate client listeners.',
      'Persist message history and paginate older messages on scroll.',
    ],
    deliverables: [
      'Multi-room real-time messaging',
      'Typing & presence indicators',
      'Persisted chat history',
    ],
  },
  {
    id: 'proj-capstone',
    slug: 'fullstack-capstone-project',
    title: 'Production MERN Capstone Platform',
    description:
      'Architect and ship a production-ready MERN product featuring RBAC, Redis caching, automated tests, Docker configuration, and deployment.',
    difficulty: 'Capstone',
    techStack: ['MERN Stack', 'Redis', 'Docker', 'Testing', 'CI/CD'],
    estimatedTime: '40 hours',
    prerequisites: ['Advanced MERN Development'],
    objectives: [
      'Design modular backend services with clear separation of concerns.',
      'Add integration tests, rate limiting, and Redis response caching.',
      'Containerize frontend and backend with reproducible environment configs.',
    ],
    deliverables: [
      'Full-stack production architecture',
      'Automated API & UI test suite',
      'Dockerized deployment setup',
    ],
  },
];
