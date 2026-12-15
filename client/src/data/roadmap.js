/**
 * Structured 4-Stage Learning Roadmap
 *
 * Explains what to learn first, what comes next, and why each dependency exists.
 */
export const roadmapStages = [
  {
    id: 'stage-beginner',
    stage: 'Beginner',
    order: 1,
    subtitle: 'Build Mental Models & Core Web Mechanics',
    description:
      'Start by understanding how browsers, HTML, CSS, and JavaScript work together before adding libraries or servers.',
    nodes: [
      {
        id: 'rm-web-foundations',
        title: 'Web Development Foundations',
        courseSlug: 'web-foundations',
        dependsOn: [],
        whyNext:
          'Every bug in React or Express eventually traces back to HTTP, the DOM, or JavaScript execution.',
        topics: ['HTTP & DNS', 'Semantic HTML', 'CSS Box Model & Grid', 'Git & GitHub'],
      },
      {
        id: 'rm-javascript',
        title: 'JavaScript Mastery',
        courseSlug: 'javascript',
        dependsOn: ['Web Development Foundations'],
        whyNext:
          'Both React (frontend) and Node.js (backend) are JavaScript. Mastering closures, arrays, and async/await unlocks everything else.',
        topics: ['ES6+ Syntax', 'Scope & Closures', 'Promises & Async/Await', 'Fetch & JSON'],
      },
    ],
  },
  {
    id: 'stage-intermediate',
    stage: 'Intermediate',
    order: 2,
    subtitle: 'Master Frontend UI & Backend Runtime',
    description:
      'Learn how to build component-driven interfaces with React and non-blocking servers with Node.js and Express.',
    nodes: [
      {
        id: 'rm-react',
        title: 'React.js',
        courseSlug: 'react-js',
        dependsOn: ['JavaScript Mastery'],
        whyNext:
          'React components rely heavily on closures, array methods, immutability, and Promises for data fetching.',
        topics: ['JSX & Components', 'Props & State', 'Hooks', 'React Router'],
      },
      {
        id: 'rm-node',
        title: 'Node.js',
        courseSlug: 'node-js',
        dependsOn: ['JavaScript Mastery'],
        whyNext:
          'Understanding Node’s event loop, modules, and file system prepares you to write fast backend APIs.',
        topics: ['Event Loop', 'Modules & NPM', 'File System & Streams', 'Environment Vars'],
      },
      {
        id: 'rm-express',
        title: 'Express.js',
        courseSlug: 'express-js',
        dependsOn: ['Node.js'],
        whyNext:
          'Express standardizes Node HTTP servers into clean routes, middleware pipelines, and REST controllers.',
        topics: ['Routing', 'Middleware', 'REST APIs', 'Validation & Errors'],
      },
      {
        id: 'rm-mongodb',
        title: 'MongoDB',
        courseSlug: 'mongodb',
        dependsOn: ['Node.js'],
        whyNext:
          'APIs need persistent storage. MongoDB stores JSON-like BSON documents that map naturally to JavaScript objects.',
        topics: ['Collections & Documents', 'CRUD & Operators', 'Aggregation', 'Mongoose'],
      },
    ],
  },
  {
    id: 'stage-advanced',
    stage: 'Advanced',
    order: 3,
    subtitle: 'Integrate the Complete MERN Stack',
    description:
      'Connect your React client, Express API, and MongoDB database with real authentication and deployment.',
    nodes: [
      {
        id: 'rm-fullstack',
        title: 'Full-stack MERN Development',
        courseSlug: 'fullstack-mern',
        dependsOn: ['React.js', 'Express.js', 'MongoDB'],
        whyNext:
          'Only after building frontend and backend independently can you cleanly debug CORS, auth tokens, and full-stack state.',
        topics: ['API Integration', 'bcrypt & JWT', 'Protected Routes', 'Full-Stack CRUD'],
      },
    ],
  },
  {
    id: 'stage-professional',
    stage: 'Professional',
    order: 4,
    subtitle: 'Production Engineering, Scale & Interviews',
    description:
      'Harden applications for real users with security best practices, caching, real-time sockets, testing, and Docker.',
    nodes: [
      {
        id: 'rm-advanced-mern',
        title: 'Advanced MERN & Production Systems',
        courseSlug: 'advanced-mern',
        dependsOn: ['Full-stack MERN Development'],
        whyNext:
          'Production teams evaluate reliability, security boundaries, performance optimization, and clear architectural reasoning.',
        topics: ['Refresh Tokens & RBAC', 'WebSockets & Redis', 'Testing & Docker', 'Interview Prep'],
      },
    ],
  },
];
