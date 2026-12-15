/**
 * Unified Curriculum Source of Truth
 *
 * All 8 MERN learning paths, modules, and lesson descriptors live here
 * with stable IDs and unique slugs. Counts, prerequisites, and Next/Prev
 * links are derived from this single dataset to prevent duplication.
 */
export const coursesData = [
  {
    id: 'course-web-foundations',
    slug: 'web-foundations',
    order: 1,
    title: 'Web Development Foundations',
    description:
      'Build rock-solid fundamentals in how the web works, semantic HTML, modern CSS, responsive layouts, core JavaScript, asynchronous programming, and Git.',
    introduction:
      'Every reliable full-stack application stands on clear web fundamentals. Before touching React or Node.js, you will understand how browsers communicate with servers, how documents are structured and styled, and how JavaScript executes both synchronously and asynchronously.',
    difficulty: 'Beginner',
    estimatedDuration: '6 weeks',
    prerequisites: ['Basic computer literacy', 'No prior coding required'],
    prerequisiteSlugs: [],
    learningObjectives: [
      'Trace the full lifecycle of an HTTP request from browser URL bar to server response.',
      'Author accessible, semantic HTML5 documents and responsive CSS layouts.',
      'Write clean ES6+ JavaScript using functions, closures, arrays, and objects.',
      'Handle asynchronous operations confidently with Promises, async/await, and Fetch.',
      'Track code changes cleanly with Git and GitHub workflows.',
    ],
    modules: [
      {
        id: 'mod-wf-core',
        slug: 'web-and-markup',
        title: 'Module 1: Web Mechanics & HTML',
        description:
          'Understand browsers, DNS, HTTP, and semantic HTML structure.',
        lessons: [
          {
            id: 'les-wf-how-the-web-works',
            slug: 'how-the-web-works',
            title: 'How the Web Works',
            summary:
              'Learn what happens behind the scenes when you type a URL: DNS resolution, TCP/TLS, HTTP requests, status codes, and browser rendering.',
            difficulty: 'Beginner',
            estimatedReadingTime: '14 min read',
            hasFullContent: true,
          },
          {
            id: 'les-wf-html-fundamentals',
            slug: 'html-fundamentals',
            title: 'HTML Fundamentals & Semantic Markup',
            summary:
              'Structure web pages using meaningful HTML5 tags, attributes, forms, and accessibility landmarks.',
            difficulty: 'Beginner',
            estimatedReadingTime: '16 min read',
            hasFullContent: true,
          },
        ],
      },
      {
        id: 'mod-wf-css',
        slug: 'css-and-responsive-design',
        title: 'Module 2: CSS & Responsive Design',
        description:
          'Style interfaces with the box model, Flexbox, Grid, and mobile-first media queries.',
        lessons: [
          {
            id: 'les-wf-css-box-model',
            slug: 'css-fundamentals-and-box-model',
            title: 'CSS Fundamentals & Box Model',
            summary:
              'Master selectors, specificity, cascade rules, padding, borders, and margins.',
            difficulty: 'Beginner',
            estimatedReadingTime: '15 min read',
            hasFullContent: false,
          },
          {
            id: 'les-wf-responsive-design',
            slug: 'responsive-design-flexbox-grid',
            title: 'Responsive Design with Flexbox & Grid',
            summary:
              'Build layouts that adapt seamlessly across mobile, tablet, and desktop screens.',
            difficulty: 'Beginner',
            estimatedReadingTime: '18 min read',
            hasFullContent: false,
          },
        ],
      },
      {
        id: 'mod-wf-js-core',
        slug: 'javascript-fundamentals',
        title: 'Module 3: JavaScript & DOM Essentials',
        description:
          'Learn variables, functions, scope, closures, arrays, objects, DOM manipulation, and events.',
        lessons: [
          {
            id: 'les-wf-js-basics',
            slug: 'javascript-fundamentals',
            title: 'JavaScript Fundamentals, Arrays & Objects',
            summary:
              'Work with types, control flow, ES6+ syntax, arrays, and structured objects.',
            difficulty: 'Beginner',
            estimatedReadingTime: '20 min read',
            hasFullContent: false,
          },
          {
            id: 'les-wf-dom-events',
            slug: 'dom-manipulation-and-events',
            title: 'DOM Manipulation & Browser Events',
            summary:
              'Select elements, update UI dynamically, and respond cleanly to user input.',
            difficulty: 'Beginner',
            estimatedReadingTime: '16 min read',
            hasFullContent: false,
          },
          {
            id: 'les-wf-scope-closures',
            slug: 'functions-scope-and-closures',
            title: 'Functions, Scope & Closures',
            summary:
              'Understand lexical scope, execution context, and practical closures.',
            difficulty: 'Intermediate',
            estimatedReadingTime: '17 min read',
            hasFullContent: false,
          },
        ],
      },
      {
        id: 'mod-wf-async-git',
        slug: 'async-js-and-git',
        title: 'Module 4: Async JavaScript, APIs & Git',
        description:
          'Master callbacks, Promises, async/await, Fetch API, JSON, and version control.',
        lessons: [
          {
            id: 'les-wf-async-promises',
            slug: 'callbacks-promises-async-await',
            title: 'Callbacks, Promises & Async/Await',
            summary:
              'Write predictable asynchronous JavaScript without callback hell.',
            difficulty: 'Intermediate',
            estimatedReadingTime: '18 min read',
            hasFullContent: false,
          },
          {
            id: 'les-wf-fetch-json',
            slug: 'fetch-api-and-json',
            title: 'Fetch API & Working with JSON',
            summary:
              'Request remote data, parse JSON responses, and handle network errors safely.',
            difficulty: 'Beginner',
            estimatedReadingTime: '14 min read',
            hasFullContent: false,
          },
          {
            id: 'les-wf-git-github',
            slug: 'git-and-github-workflow',
            title: 'Git & GitHub Essentials',
            summary:
              'Commit history, branching, merging, and collaborating via pull requests.',
            difficulty: 'Beginner',
            estimatedReadingTime: '15 min read',
            hasFullContent: false,
          },
        ],
      },
    ],
  },
  {
    id: 'course-javascript',
    slug: 'javascript',
    order: 2,
    title: 'JavaScript',
    description:
      'Deepen your mastery of modern ES6+ JavaScript, execution mechanics, higher-order array methods, modules, and clean error handling.',
    introduction:
      'Strong JavaScript skills separate developers who copy snippets from engineers who debug and architect confidently. This path bridges beginner syntax and production-grade JS patterns.',
    difficulty: 'Beginner',
    estimatedDuration: '4 weeks',
    prerequisites: ['Web Development Foundations'],
    prerequisiteSlugs: ['web-foundations'],
    learningObjectives: [
      'Understand the JavaScript call stack, memory heap, and microtask queue.',
      'Transform data cleanly with map, filter, reduce, destructuring, and spread.',
      'Organize code with ES Modules and custom error classes.',
    ],
    modules: [
      {
        id: 'mod-js-modern',
        slug: 'modern-es6-patterns',
        title: 'Module 1: Modern ES6+ & Data Transformations',
        description: 'Destructuring, rest/spread, immutability, and functional methods.',
        lessons: [
          {
            id: 'les-js-es6-deep-dive',
            slug: 'es6-destructuring-spread-modules',
            title: 'ES6+ Destructuring, Spread & Modules',
            summary: 'Write concise, immutable data transformations in modern JS.',
            difficulty: 'Beginner',
            estimatedReadingTime: '15 min read',
            hasFullContent: false,
          },
          {
            id: 'les-js-array-pipelines',
            slug: 'higher-order-array-methods',
            title: 'Higher-Order Array Methods (map, filter, reduce)',
            summary: 'Process lists declaratively without mutating original state.',
            difficulty: 'Intermediate',
            estimatedReadingTime: '18 min read',
            hasFullContent: false,
          },
        ],
      },
      {
        id: 'mod-js-runtime',
        slug: 'runtime-and-patterns',
        title: 'Module 2: Execution Context & Error Handling',
        description: 'How JavaScript runs under the hood and handles failures gracefully.',
        lessons: [
          {
            id: 'les-js-event-loop',
            slug: 'browser-event-loop-and-microtasks',
            title: 'Call Stack, Event Loop & Microtask Queue',
            summary: 'Visualize why Promises execute before setTimeout callbacks.',
            difficulty: 'Intermediate',
            estimatedReadingTime: '19 min read',
            hasFullContent: false,
          },
        ],
      },
    ],
  },
  {
    id: 'course-react',
    slug: 'react-js',
    order: 3,
    title: 'React.js',
    description:
      'Build modular, declarative user interfaces with React, Vite, hooks, React Router, API integration, and clean component architecture.',
    introduction:
      'React lets you model UI as a predictable function of state. You will progress from JSX and props to custom hooks, routing, and performance tuning.',
    difficulty: 'Intermediate',
    estimatedDuration: '6 weeks',
    prerequisites: ['Web Development Foundations', 'JavaScript'],
    prerequisiteSlugs: ['web-foundations', 'javascript'],
    learningObjectives: [
      'Design composable components using JSX, props, and unidirectional data flow.',
      'Manage local and shared state with useState, useEffect, useRef, and useContext.',
      'Build multi-page SPAs with React Router and clean API service layers.',
    ],
    modules: [
      {
        id: 'mod-react-core',
        slug: 'react-core-concepts',
        title: 'Module 1: Components, JSX, Props & State',
        description: 'Core mental model of React rendering and component state.',
        lessons: [
          {
            id: 'les-react-intro-vite',
            slug: 'introduction-to-react-and-vite',
            title: 'Introduction to React & Vite Setup',
            summary: 'Why React exists and how Vite powers fast modern builds.',
            difficulty: 'Beginner',
            estimatedReadingTime: '14 min read',
            hasFullContent: false,
          },
          {
            id: 'les-react-jsx-props-state',
            slug: 'jsx-components-props-and-state',
            title: 'JSX, Components, Props & State',
            summary: 'Pass data down via props and trigger re-renders safely with state.',
            difficulty: 'Beginner',
            estimatedReadingTime: '18 min read',
            hasFullContent: false,
          },
        ],
      },
      {
        id: 'mod-react-hooks',
        slug: 'react-hooks-and-routing',
        title: 'Module 2: Hooks, Forms & Routing',
        description: 'Side effects, refs, context, custom hooks, and React Router.',
        lessons: [
          {
            id: 'les-react-useeffect-forms',
            slug: 'useeffect-lists-keys-and-forms',
            title: 'useEffect, Lists, Keys & Controlled Forms',
            summary: 'Synchronize components with external data and build reliable forms.',
            difficulty: 'Intermediate',
            estimatedReadingTime: '20 min read',
            hasFullContent: false,
          },
          {
            id: 'les-react-router-context',
            slug: 'custom-hooks-context-and-router',
            title: 'Custom Hooks, useContext & React Router',
            summary: 'Share logic cleanly and structure multi-route React applications.',
            difficulty: 'Intermediate',
            estimatedReadingTime: '22 min read',
            hasFullContent: false,
          },
        ],
      },
    ],
  },
  {
    id: 'course-node',
    slug: 'node-js',
    order: 4,
    title: 'Node.js',
    description:
      'Step outside the browser into server-side JavaScript with Node.js architecture, the event loop, modules, NPM, streams, and environment config.',
    introduction:
      'Node.js brings JavaScript to the server. You will learn how Node handles thousands of concurrent I/O operations on a single thread and how built-in modules work.',
    difficulty: 'Intermediate',
    estimatedDuration: '4 weeks',
    prerequisites: ['JavaScript'],
    prerequisiteSlugs: ['javascript'],
    learningObjectives: [
      'Explain Node.js non-blocking I/O and the libuv event loop.',
      'Build CLI tools and basic servers using fs, path, events, and http.',
      'Manage packages with NPM and configure environment variables securely.',
    ],
    modules: [
      {
        id: 'mod-node-runtime',
        slug: 'nodejs-architecture',
        title: 'Module 1: Node.js Architecture & Modules',
        description: 'Runtime internals, CommonJS vs ES Modules, and NPM.',
        lessons: [
          {
            id: 'les-node-intro-arch',
            slug: 'introduction-to-nodejs-and-architecture',
            title: 'Introduction to Node.js & Runtime Architecture',
            summary: 'How V8 and libuv turn JavaScript into a backend runtime.',
            difficulty: 'Intermediate',
            estimatedReadingTime: '16 min read',
            hasFullContent: false,
          },
          {
            id: 'les-node-fs-http',
            slug: 'file-system-streams-and-http-module',
            title: 'File System, Streams, Buffers & HTTP Module',
            summary: 'Read files efficiently and create a raw HTTP server from scratch.',
            difficulty: 'Intermediate',
            estimatedReadingTime: '19 min read',
            hasFullContent: false,
          },
        ],
      },
    ],
  },
  {
    id: 'course-express',
    slug: 'express-js',
    order: 5,
    title: 'Express.js',
    description:
      'Design clean, secure REST APIs with Express routing, middleware pipelines, controllers, validation, centralized error handling, and auth.',
    introduction:
      'Express.js gives Node.js servers structure. You will learn how requests flow through middleware, how to separate routes from controllers, and how to harden API endpoints.',
    difficulty: 'Intermediate',
    estimatedDuration: '4 weeks',
    prerequisites: ['Node.js'],
    prerequisiteSlugs: ['node-js'],
    learningObjectives: [
      'Structure scalable Express applications using routes, controllers, and services.',
      'Write custom middleware for logging, validation, authentication, and errors.',
      'Build RESTful APIs with consistent status codes and security headers.',
    ],
    modules: [
      {
        id: 'mod-express-apis',
        slug: 'routing-and-middleware',
        title: 'Module 1: Routing, Middleware & REST APIs',
        description: 'Request lifecycle, controllers, and structured error handling.',
        lessons: [
          {
            id: 'les-express-routing-middleware',
            slug: 'express-server-routing-and-middleware',
            title: 'Express Server, Routing & Middleware Pipeline',
            summary: 'Trace req, res, and next() through an Express request lifecycle.',
            difficulty: 'Intermediate',
            estimatedReadingTime: '17 min read',
            hasFullContent: false,
          },
          {
            id: 'les-express-rest-errors',
            slug: 'controllers-validation-and-error-handling',
            title: 'Controllers, Validation & Centralized Error Handling',
            summary: 'Keep route handlers thin and API error responses predictable.',
            difficulty: 'Intermediate',
            estimatedReadingTime: '20 min read',
            hasFullContent: false,
          },
        ],
      },
    ],
  },
  {
    id: 'course-mongodb',
    slug: 'mongodb',
    order: 6,
    title: 'MongoDB',
    description:
      'Model document databases effectively with MongoDB, CRUD operators, aggregation pipelines, indexing, Mongoose schemas, and Atlas.',
    introduction:
      'Data modeling defines how fast and maintainable your backend is. Learn when to embed vs reference documents and how Mongoose enforces structure.',
    difficulty: 'Intermediate',
    estimatedDuration: '4 weeks',
    prerequisites: ['JavaScript', 'Node.js'],
    prerequisiteSlugs: ['javascript', 'node-js'],
    learningObjectives: [
      'Compare relational SQL models with MongoDB document collections.',
      'Execute CRUD, query, update, and aggregation operations confidently.',
      'Design Mongoose schemas, indexes, and relationships for production apps.',
    ],
    modules: [
      {
        id: 'mod-mongo-core',
        slug: 'mongodb-and-mongoose',
        title: 'Module 1: Document Modeling & Mongoose',
        description: 'Collections, documents, CRUD, indexing, and Mongoose ODMs.',
        lessons: [
          {
            id: 'les-mongo-arch-crud',
            slug: 'mongodb-architecture-and-crud',
            title: 'MongoDB Architecture, Collections & CRUD',
            summary: 'Understand BSON documents, collections, and core query operators.',
            difficulty: 'Beginner',
            estimatedReadingTime: '16 min read',
            hasFullContent: false,
          },
          {
            id: 'les-mongo-mongoose-schemas',
            slug: 'schema-design-indexing-and-mongoose',
            title: 'Schema Design, Indexing & Mongoose Relationships',
            summary: 'Model one-to-many relationships and optimize common queries.',
            difficulty: 'Intermediate',
            estimatedReadingTime: '21 min read',
            hasFullContent: false,
          },
        ],
      },
    ],
  },
  {
    id: 'course-fullstack-mern',
    slug: 'fullstack-mern',
    order: 7,
    title: 'Full-stack MERN Development',
    description:
      'Connect React, Express, Node.js, and MongoDB into complete full-stack applications with JWT authentication, protected routes, CRUD, and deployment.',
    introduction:
      'Bring all four pillars of the MERN stack together. You will wire frontend clients to persistent APIs, implement secure login flows, and deploy working applications.',
    difficulty: 'Advanced',
    estimatedDuration: '6 weeks',
    prerequisites: ['React.js', 'Express.js', 'MongoDB'],
    prerequisiteSlugs: ['react-js', 'express-js', 'mongodb'],
    learningObjectives: [
      'Connect a React Vite frontend to an Express + MongoDB backend cleanly.',
      'Implement user registration, bcrypt password hashing, and JWT auth.',
      'Protect frontend routes and backend endpoints with role-based checks.',
    ],
    modules: [
      {
        id: 'mod-mern-integration',
        slug: 'integration-and-auth',
        title: 'Module 1: Stack Integration & JWT Auth',
        description: 'End-to-end data flow, authentication, and protected CRUD.',
        lessons: [
          {
            id: 'les-mern-react-express-bridge',
            slug: 'connecting-react-express-and-mongodb',
            title: 'Connecting React, Express & MongoDB',
            summary: 'Configure CORS, API clients, loading states, and error boundaries.',
            difficulty: 'Intermediate',
            estimatedReadingTime: '19 min read',
            hasFullContent: false,
          },
          {
            id: 'les-mern-jwt-protected-routes',
            slug: 'user-auth-jwt-and-protected-routes',
            title: 'User Registration, Login, JWT & Protected Routes',
            summary: 'Hash passwords with bcrypt and verify tokens on every protected call.',
            difficulty: 'Advanced',
            estimatedReadingTime: '24 min read',
            hasFullContent: false,
          },
        ],
      },
    ],
  },
  {
    id: 'course-advanced-mern',
    slug: 'advanced-mern',
    order: 8,
    title: 'Advanced MERN Development',
    description:
      'Master production engineering: refresh token rotation, RBAC, WebSockets/Socket.io, Redis caching, testing, Docker, security, and interview prep.',
    introduction:
      'Go beyond CRUD tutorials into real-world engineering tradeoffs: concurrency, caching, automated tests, containerization, and production reliability.',
    difficulty: 'Professional',
    estimatedDuration: '6 weeks',
    prerequisites: ['Full-stack MERN Development'],
    prerequisiteSlugs: ['fullstack-mern'],
    learningObjectives: [
      'Implement refresh token rotation and role-based access control (RBAC).',
      'Add real-time communication with WebSockets and caching with Redis.',
      'Containerize MERN services with Docker and prepare for technical interviews.',
    ],
    modules: [
      {
        id: 'mod-adv-architecture',
        slug: 'realtime-caching-and-security',
        title: 'Module 1: Security, Real-Time & Caching',
        description: 'Hardened auth, Socket.io, and Redis fundamentals.',
        lessons: [
          {
            id: 'les-adv-refresh-rbac',
            slug: 'refresh-tokens-and-rbac',
            title: 'Refresh Tokens & Role-Based Access Control',
            summary: 'Design resilient session lifecycles with strict server-side checks.',
            difficulty: 'Advanced',
            estimatedReadingTime: '23 min read',
            hasFullContent: false,
          },
          {
            id: 'les-adv-websockets-redis',
            slug: 'websockets-socketio-and-redis',
            title: 'WebSockets, Socket.io & Redis Fundamentals',
            summary: 'Stream live events and accelerate hot queries with in-memory caching.',
            difficulty: 'Advanced',
            estimatedReadingTime: '22 min read',
            hasFullContent: false,
          },
        ],
      },
      {
        id: 'mod-adv-production',
        slug: 'testing-docker-and-production',
        title: 'Module 2: Testing, Docker & Production Delivery',
        description: 'Automated tests, containerization, debugging, and interview readiness.',
        lessons: [
          {
            id: 'les-adv-testing-docker',
            slug: 'testing-docker-and-production-deployment',
            title: 'Testing, Docker & Production Deployment',
            summary: 'Ship predictable builds with environment separation and CI checks.',
            difficulty: 'Advanced',
            estimatedReadingTime: '25 min read',
            hasFullContent: false,
          },
        ],
      },
    ],
  },
];
