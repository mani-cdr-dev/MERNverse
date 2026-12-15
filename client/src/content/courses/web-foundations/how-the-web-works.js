/**
 * Full 23-Section Lesson: How the Web Works
 * Course: Web Development Foundations (course-web-foundations)
 * Lesson ID: les-wf-how-the-web-works
 */
export const howTheWebWorksLesson = {
  lessonId: 'les-wf-how-the-web-works',
  keyTerms: [
    {
      term: 'Client',
      definition:
        'Software (usually a web browser like Chrome or Firefox, or a React app) that requests data or web pages from a server.',
    },
    {
      term: 'Server',
      definition:
        'A remote computer running software (like Node.js + Express) that listens for incoming requests and sends back responses.',
    },
    {
      term: 'DNS (Domain Name System)',
      definition:
        'The internet’s address book that translates human-readable domain names (example.com) into numeric IP addresses (93.184.216.34).',
    },
    {
      term: 'HTTP / HTTPS',
      definition:
        'Hypertext Transfer Protocol (and its encrypted version over TLS) — the standard set of rules clients and servers use to exchange messages.',
    },
  ],
  officialDocs: [
    {
      label: 'MDN: How the Web works',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works',
    },
    {
      label: 'MDN: An overview of HTTP',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
    },
    {
      label: 'MDN: HTTP response status codes',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
    },
  ],
  sections: [
    {
      id: 'what-is-this-concept',
      number: 1,
      title: 'What is this concept?',
      level: 'Beginner',
      paragraphs: [
        '“How the Web Works” explains the end-to-end journey of a web request: everything that happens between typing a website address into your browser and seeing a rendered page—or receiving JSON data from an API—on your screen.',
        'Whether you are building a static HTML page or a full-stack MERN application with React, Express, Node.js, and MongoDB, every feature you write operates inside this exact client–server communication cycle.',
      ],
    },
    {
      id: 'simple-definition',
      number: 2,
      title: 'Simple definition',
      level: 'Beginner',
      paragraphs: [
        'The World Wide Web is a system where a client (your browser) asks a server (another computer on the internet) for a resource using a URL, and the server replies with files or data over HTTP.',
      ],
    },
    {
      id: 'why-do-we-need-it',
      number: 3,
      title: 'Why do we need it?',
      level: 'Beginner',
      paragraphs: [
        'Many beginners start writing React or Express code without knowing what happens on the network. When an API returns a 404 Not Found, a 500 Internal Server Error, or a CORS failure, it feels mysterious if you do not understand HTTP requests and responses.',
        'Understanding the web’s request–response model makes debugging dramatically faster and gives you a clear mental map of where HTML, CSS, React, Node.js, Express, and MongoDB fit.',
      ],
    },
    {
      id: 'real-world-analogy',
      number: 4,
      title: 'Real-world analogy',
      level: 'Beginner',
      paragraphs: [
        'Think of visiting a restaurant:',
        '1. You (the Client / Browser) look at the restaurant name and find its street address using a map app (DNS lookup).',
        '2. You speak to the waiter using a shared language and order format (HTTP Request: “GET /menu” or “POST /order”).',
        '3. The kitchen (the Backend Server + Database) prepares your dish and checks inventory.',
        '4. The waiter brings back your food along with a clear status (HTTP Response: “200 OK — here is your meal”, or “404 — that item is not on the menu”).',
      ],
    },
    {
      id: 'prerequisites',
      number: 5,
      title: 'Prerequisites',
      level: 'Beginner',
      bullets: [
        'Familiarity with using a web browser (Chrome, Edge, or Firefox).',
        'No prior programming syntax is required—all code snippets below are explained line by line.',
      ],
    },
    {
      id: 'how-does-it-work',
      number: 6,
      title: 'How does it work?',
      level: 'Beginner',
      paragraphs: [
        'When you navigate to https://api.example.com/users, five coordinated steps happen in milliseconds:',
      ],
      diagram: {
        title: 'Client–Server Request & Response Cycle',
        language: 'text',
        code: `[Browser / Client]
   |
   | 1. DNS Lookup: "example.com" -> 93.184.216.34
   | 2. TCP + TLS Handshake (secure encrypted tunnel)
   | 3. HTTP Request:  GET /users HTTP/1.1
   v
[Web Server (Node.js / Express)]
   |
   | 4. Server reads database (MongoDB) & prepares response
   v
[Browser / Client]
   ^ 5. HTTP Response: 200 OK + HTML / JSON + CSS + JS
   |
   | 6. Browser parses HTML -> DOM, CSS -> CSSOM, runs JavaScript`,
      },
    },
    {
      id: 'technical-explanation',
      number: 7,
      title: 'Technical explanation',
      level: 'Intermediate',
      paragraphs: [
        '1. URL Parsing: The browser breaks a URL into scheme (https), host (example.com), port (443 by default for HTTPS), path (/users), and optional query parameters (?role=student).',
        '2. DNS Resolution: The browser checks local caches (browser, OS, router) and then queries DNS resolvers to resolve the hostname into an IPv4 or IPv6 address.',
        '3. TCP & TLS Handshake: A reliable TCP connection is established, followed by a TLS handshake for HTTPS so headers and payloads cannot be read or tampered with in transit.',
        '4. HTTP Request & Response: HTTP is stateless—each request carries its own method (GET, POST, PUT, PATCH, DELETE), headers (like Content-Type or Authorization), and optional body. The server replies with a 3-digit status code (2xx success, 3xx redirect, 4xx client error, 5xx server error), response headers, and a response body.',
        '5. Critical Rendering Path: If the response is HTML, the browser builds the DOM tree, fetches linked CSS to build the CSSOM, combines them into a Render Tree, calculates layout, and paints pixels to the screen.',
      ],
    },
    {
      id: 'syntax',
      number: 8,
      title: 'Syntax',
      level: 'Beginner',
      paragraphs: [
        'A raw HTTP/1.1 request and response follow a plain-text structure with a start line, key-value headers, a blank line, and an optional body:',
      ],
      codeBlock: {
        language: 'http',
        filename: 'http-message-format.http',
        code: `METHOD /path?query=value HTTP/1.1
Host: domain.com
Header-Name: Header-Value

{ "optional": "request body for POST/PUT/PATCH" }`,
      },
    },
    {
      id: 'basic-example',
      number: 9,
      title: 'Basic example',
      level: 'Beginner',
      paragraphs: [
        'Here is a minimal HTTP GET request asking a server for a webpage or user list, and a typical 200 OK response:',
      ],
      codeBlock: {
        language: 'http',
        filename: 'basic-get-exchange.http',
        code: `// Request sent by browser
GET /index.html HTTP/1.1
Host: developer.mozilla.org
Accept: text/html

// Response sent by server
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8

<!doctype html>
<html>
  <body><h1>Hello, Web!</h1></body>
</html>`,
      },
    },
    {
      id: 'intermediate-example',
      number: 10,
      title: 'Intermediate example',
      level: 'Intermediate',
      paragraphs: [
        'In MERN apps, React does not always ask for a full HTML page—it sends JSON API requests using fetch() to an Express server:',
      ],
      codeBlock: {
        language: 'javascript',
        filename: 'fetch-users.js',
        code: `async function loadLessons() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=2');

  if (!response.ok) {
    throw new Error(\`HTTP error! Status: \${response.status}\`);
  }

  const posts = await response.json();
  console.log(posts);
}

loadLessons();`,
      },
    },
    {
      id: 'advanced-example',
      number: 11,
      title: 'Advanced example',
      level: 'Advanced',
      paragraphs: [
        'When creating data (such as registering a user or saving a lesson), the client uses POST with a JSON Content-Type header and inspects both status code and JSON error messages:',
      ],
      codeBlock: {
        language: 'javascript',
        filename: 'create-note-request.js',
        code: `async function createNote(title) {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      title,
      userId: 1,
    }),
  });

  if (response.status !== 201) {
    throw new Error(\`Unexpected status: \${response.status}\`);
  }

  return response.json();
}`,
      },
    },
    {
      id: 'complete-working-source-code',
      number: 12,
      title: 'Complete working source code',
      level: 'Beginner',
      paragraphs: [
        'You can run this small Node.js script (or paste the fetch portion into your browser DevTools console) to observe a complete HTTP request, status check, response header inspection, and JSON parsing:',
      ],
      codeBlock: {
        language: 'javascript',
        filename: 'inspect-http-request.mjs',
        code: `// Run with: node inspect-http-request.mjs (Node 18+ includes built-in fetch)
const API_URL = 'https://jsonplaceholder.typicode.com/users/1';

async function inspectHttpExchange() {
  console.log('1. Sending GET request to:', API_URL);

  const response = await fetch(API_URL, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  console.log('2. Status Code:', response.status, response.statusText);
  console.log('3. Content-Type:', response.headers.get('content-type'));

  if (!response.ok) {
    throw new Error(\`Request failed with status \${response.status}\`);
  }

  const user = await response.json();
  console.log('4. Parsed User:', {
    id: user.id,
    name: user.name,
    username: user.username,
  });
}

inspectHttpExchange().catch((err) => {
  console.error('Network or HTTP error:', err.message);
});`,
      },
    },
    {
      id: 'line-by-line-explanation',
      number: 13,
      title: 'Line-by-line explanation',
      level: 'Beginner',
      lineExplanations: [
        {
          lines: 'Line 2',
          explanation:
            'Defines the target URL (scheme https, host jsonplaceholder.typicode.com, path /users/1).',
        },
        {
          lines: 'Lines 7–10',
          explanation:
            'Calls fetch() with the GET method and tells the server via the Accept header that the client prefers JSON.',
        },
        {
          lines: 'Lines 12–13',
          explanation:
            'Reads the HTTP status code (e.g. 200) and Content-Type response header sent back by the server.',
        },
        {
          lines: 'Lines 15–17',
          explanation:
            'Checks response.ok (true for 200–299). Remember: fetch() does not reject on 404 or 500, so checking response.ok is essential.',
        },
        {
          lines: 'Lines 19–24',
          explanation:
            'Parses the response body stream from JSON text into a JavaScript object and logs key fields.',
        },
        {
          lines: 'Lines 27–29',
          explanation:
            'Catches DNS failures, offline errors, or thrown HTTP errors so the script fails cleanly.',
        },
      ],
    },
    {
      id: 'expected-output',
      number: 14,
      title: 'Expected output',
      level: 'Beginner',
      paragraphs: [
        'Running the script while online produces output similar to:',
      ],
      codeBlock: {
        language: 'text',
        filename: 'terminal-output.txt',
        code: `1. Sending GET request to: https://jsonplaceholder.typicode.com/users/1
2. Status Code: 200 OK
3. Content-Type: application/json; charset=utf-8
4. Parsed User: { id: 1, name: 'Leanne Graham', username: 'Bret' }`,
      },
    },
    {
      id: 'real-world-applications',
      number: 15,
      title: 'Real-world applications',
      level: 'Beginner',
      bullets: [
        'Loading your React single-page application bundle from a CDN or Vite server.',
        'Sending login credentials over HTTPS POST to an Express /api/auth/login endpoint.',
        'Debugging slow API calls or failed requests in Chrome DevTools → Network tab.',
        'Designing RESTful status codes (200, 201, 400, 401, 404, 500) in Node.js backends.',
      ],
    },
    {
      id: 'common-mistakes',
      number: 16,
      title: 'Common mistakes',
      level: 'Beginner',
      bullets: [
        'Assuming fetch() throws an error on 404 or 500 responses—it only rejects on network failures, so always check response.ok.',
        'Forgetting Content-Type: application/json when sending JSON bodies to Express (causing req.body to be undefined).',
        'Confusing HTTP status 401 (Unauthorized / not logged in) with 403 (Forbidden / logged in but lacking permission).',
      ],
    },
    {
      id: 'debugging-tips',
      number: 17,
      title: 'Debugging tips',
      level: 'Beginner',
      bullets: [
        'Open Browser DevTools → Network tab, filter by Fetch/XHR, and inspect Request Headers, Payload, Status, and Response.',
        'Verify the exact URL path and HTTP method—many 404 errors are simply a GET vs POST mismatch or missing /api prefix.',
        'Test backend endpoints independently with curl or Postman/Thunder Client before blaming React.',
      ],
    },
    {
      id: 'best-practices',
      number: 18,
      title: 'Best practices',
      level: 'Intermediate',
      bullets: [
        'Always serve production web apps and APIs over HTTPS so tokens and passwords are encrypted.',
        'Use semantically accurate HTTP methods (GET for reads, POST for creates, PUT/PATCH for updates, DELETE for removals).',
        'Return clear, consistent status codes and structured JSON error payloads from your backend.',
      ],
    },
    {
      id: 'practice-exercises',
      number: 19,
      title: 'Practice exercises',
      level: 'Beginner',
      bullets: [
        'Exercise 1: Open DevTools → Network tab on any website, reload the page, and identify the status code and Content-Type of the first document request.',
        'Exercise 2: Modify the complete source code to request /users/999999 and observe how checking response.ok catches the 404 status.',
      ],
    },
    {
      id: 'exercise-solutions',
      number: 20,
      title: 'Exercise solutions',
      level: 'Beginner',
      paragraphs: [
        'For Exercise 2, changing the URL to /users/999999 returns HTTP 404. Because response.ok is false for 404, our if (!response.ok) guard throws an error before calling response.json():',
      ],
      codeBlock: {
        language: 'javascript',
        filename: 'exercise-2-solution.js',
        code: `const response = await fetch('https://jsonplaceholder.typicode.com/users/999999');
if (!response.ok) {
  console.error(\`Handled gracefully: server returned \${response.status}\`);
}`,
      },
    },
    {
      id: 'interview-questions',
      number: 21,
      title: 'Interview questions',
      level: 'Intermediate',
      qaList: [
        {
          question: 'What happens when you type a URL into a browser and press Enter?',
          level: 'Beginner',
          answer:
            'The browser parses the URL, resolves the domain to an IP address via DNS, opens a TCP connection (and TLS handshake for HTTPS), sends an HTTP GET request, receives an HTTP response, and parses HTML/CSS/JS to render the page.',
        },
        {
          question: 'Why is HTTP called a stateless protocol, and how do apps remember logged-in users?',
          level: 'Intermediate',
          answer:
            'Stateless means the server does not automatically remember previous requests. Web apps maintain session state by sending credentials (such as HTTP-only session cookies or JWT Authorization headers) with each subsequent request.',
        },
        {
          question: 'What is the difference between 401 and 403 status codes?',
          level: 'Intermediate',
          answer:
            '401 Unauthorized means the client has not provided valid authentication credentials. 403 Forbidden means the server understands who the client is, but the user lacks permission to access the resource.',
        },
      ],
    },
    {
      id: 'quick-revision-summary',
      number: 22,
      title: 'Quick revision summary',
      level: 'Beginner',
      bullets: [
        'DNS converts domain names into IP addresses.',
        'HTTPS encrypts HTTP communication using TLS.',
        'Clients send HTTP requests (method + path + headers + optional body); servers reply with status codes + headers + body.',
        'Always verify response.ok when using fetch().',
      ],
    },
    {
      id: 'next-recommended-lesson',
      number: 23,
      title: 'Next recommended lesson',
      level: 'Beginner',
      paragraphs: [
        'Now that you understand how browsers request and receive documents over HTTP, continue to HTML Fundamentals & Semantic Markup to learn how the browser structures the document it receives.',
      ],
    },
  ],
};
