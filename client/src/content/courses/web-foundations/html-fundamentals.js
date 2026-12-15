/**
 * Full 23-Section Lesson: HTML Fundamentals & Semantic Markup
 * Course: Web Development Foundations (course-web-foundations)
 * Lesson ID: les-wf-html-fundamentals
 */
export const htmlFundamentalsLesson = {
  lessonId: 'les-wf-html-fundamentals',
  keyTerms: [
    {
      term: 'HTML (HyperText Markup Language)',
      definition:
        'The standard markup language that defines the structure and meaning of content on a web page.',
    },
    {
      term: 'Element & Tag',
      definition:
        'An HTML element consists of an opening tag (<p>), content, and a closing tag (</p>), or a self-closing void element like <img />.',
    },
    {
      term: 'Semantic HTML',
      definition:
        'Using tags that describe the meaning of their content (<header>, <nav>, <main>, <article>, <footer>) instead of generic <div> containers everywhere.',
    },
    {
      term: 'DOM (Document Object Model)',
      definition:
        'The live tree of nodes the browser creates in memory from your HTML so CSS can style it and JavaScript/React can update it.',
    },
  ],
  officialDocs: [
    {
      label: 'MDN: HTML Basics',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Creating_the_content',
    },
    {
      label: 'MDN: HTML elements reference',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element',
    },
    {
      label: 'MDN: Semantics in HTML',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Semantics#semantics_in_html',
    },
  ],
  sections: [
    {
      id: 'what-is-this-concept',
      number: 1,
      title: 'What is this concept?',
      level: 'Beginner',
      paragraphs: [
        'HTML (HyperText Markup Language) is the structural backbone of every web page and every React application. Even when you write JSX inside React components, React ultimately renders HTML elements into the browser’s DOM.',
        'Semantic markup means choosing HTML tags based on what the content represents—such as headings, navigation menus, articles, buttons, and forms—rather than just how it looks.',
      ],
    },
    {
      id: 'simple-definition',
      number: 2,
      title: 'Simple definition',
      level: 'Beginner',
      paragraphs: [
        'HTML is a system of descriptive tags that tells the browser what each piece of content is (a heading, a paragraph, a link, a button, or a form input) so browsers, screen readers, and search engines can understand the page.',
      ],
    },
    {
      id: 'why-do-we-need-it',
      number: 3,
      title: 'Why do we need it?',
      level: 'Beginner',
      paragraphs: [
        'Without HTML structure, a web page would just be an unformatted wall of plain text with no links, buttons, images, or hierarchy.',
        'Using proper semantic HTML also gives you built-in accessibility for free: a <button> automatically works with Enter/Space keys and screen readers, whereas a clickable <div> does not.',
      ],
    },
    {
      id: 'real-world-analogy',
      number: 4,
      title: 'Real-world analogy',
      level: 'Beginner',
      paragraphs: [
        'Think of building a house:',
        '• HTML is the architectural frame—walls, doors, windows, and room labels (kitchen, bedroom, hallway).',
        '• CSS is the interior design—paint colors, lighting, spacing, and typography.',
        '• JavaScript (and React) is the electrical and smart-home wiring—lights turning on when you press a switch or data updating dynamically.',
      ],
    },
    {
      id: 'prerequisites',
      number: 5,
      title: 'Prerequisites',
      level: 'Beginner',
      bullets: [
        'Basic understanding of how browsers receive HTML over HTTP (covered in Lesson 1: How the Web Works).',
        'A code editor such as VS Code and any modern web browser.',
      ],
    },
    {
      id: 'how-does-it-work',
      number: 6,
      title: 'How does it work?',
      level: 'Beginner',
      paragraphs: [
        'When the browser receives an HTML file, it reads the document top to bottom and constructs an in-memory tree called the DOM (Document Object Model):',
      ],
      diagram: {
        title: 'HTML Document to Browser DOM Tree',
        language: 'text',
        code: `<html>
 ├── <head>
 │    ├── <meta charset="UTF-8">
 │    └── <title>Lesson Page</title>
 └── <body>
      ├── <header> -> <nav> -> <a>Links</a>
      ├── <main>
      │    └── <article>
      │         ├── <h1>Main Title</h1>
      │         └── <p>Readable explanation</p>
      └── <footer> -> <p>Copyright</p>`,
      },
    },
    {
      id: 'technical-explanation',
      number: 7,
      title: 'Technical explanation',
      level: 'Intermediate',
      paragraphs: [
        'Every valid HTML5 document starts with <!DOCTYPE html> to enable standards mode in browsers (preventing legacy quirks mode).',
        'Inside <html>, <head> holds machine-readable metadata (charset, viewport settings for mobile responsiveness, title, stylesheets), while <body> holds visible user-facing content.',
        'HTML elements can accept attributes (such as href on <a>, src and alt on <img>, type and required on <input>) that configure behavior and accessibility.',
        'Landmark tags (<header>, <nav>, <main>, <section>, <article>, <aside>, <footer>) create an accessible outline that assistive technologies use to jump directly between regions.',
      ],
    },
    {
      id: 'syntax',
      number: 8,
      title: 'Syntax',
      level: 'Beginner',
      paragraphs: [
        'Most HTML elements wrap content with an opening tag, optional attributes, and a closing tag:',
      ],
      codeBlock: {
        language: 'html',
        filename: 'element-anatomy.html',
        code: `<tagname attribute="value">Content goes here</tagname>

<!-- Void (self-closing) elements have no closing tag -->
<img src="/diagram.png" alt="Request lifecycle diagram" />`,
      },
    },
    {
      id: 'basic-example',
      number: 9,
      title: 'Basic example',
      level: 'Beginner',
      paragraphs: [
        'A minimal valid HTML5 document with proper encoding, mobile viewport meta tag, heading, and paragraph:',
      ],
      codeBlock: {
        language: 'html',
        filename: 'minimal-page.html',
        code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My First Web Page</title>
  </head>
  <body>
    <h1>Welcome to Web Development</h1>
    <p>HTML gives meaning and structure to every page on the web.</p>
  </body>
</html>`,
      },
    },
    {
      id: 'intermediate-example',
      number: 10,
      title: 'Intermediate example',
      level: 'Intermediate',
      paragraphs: [
        'Replacing generic <div> containers with semantic landmarks and an accessible labeled form:',
      ],
      codeBlock: {
        language: 'html',
        filename: 'semantic-form.html',
        code: `<main>
  <section aria-labelledby="newsletter-heading">
    <h2 id="newsletter-heading">Subscribe to Lesson Updates</h2>
    <form action="/subscribe" method="POST">
      <label for="learner-email">Email address</label>
      <input
        id="learner-email"
        name="email"
        type="email"
        placeholder="you@example.com"
        required
      />
      <button type="submit">Join Mailing List</button>
    </form>
  </section>
</main>`,
      },
    },
    {
      id: 'advanced-example',
      number: 11,
      title: 'Advanced example',
      level: 'Advanced',
      paragraphs: [
        'Using native HTML elements like <details> and <summary> for accessible interactive disclosures without writing JavaScript, plus proper ARIA relationships:',
      ],
      codeBlock: {
        language: 'html',
        filename: 'accessible-disclosure.html',
        code: `<article aria-labelledby="exercise-title">
  <h3 id="exercise-title">Practice Challenge: Semantic Card</h3>
  <p>Convert a div-based card into semantic HTML landmarks.</p>

  <details>
    <summary>Reveal Reference Solution</summary>
    <p>Wrap the card in an &lt;article&gt; and keep one &lt;h3&gt; heading.</p>
  </details>
</article>`,
      },
    },
    {
      id: 'complete-working-source-code',
      number: 12,
      title: 'Complete working source code',
      level: 'Beginner',
      paragraphs: [
        'Save this file as index.html and open it directly in your browser to see a complete semantic lesson article layout:',
      ],
      codeBlock: {
        language: 'html',
        filename: 'index.html',
        code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Semantic Lesson Preview</title>
  </head>
  <body>
    <header>
      <nav aria-label="Primary">
        <a href="#overview">Overview</a>
        <a href="#topics">Topics</a>
      </nav>
    </header>

    <main id="overview">
      <article>
        <h1>HTML Fundamentals</h1>
        <p>Semantic elements describe meaning for users and browsers.</p>

        <section id="topics">
          <h2>Core Building Blocks</h2>
          <ul>
            <li>Headings (h1 through h6)</li>
            <li>Paragraphs and lists</li>
            <li>Links, images, and forms</li>
          </ul>
        </section>
      </article>
    </main>

    <footer>
      <p>Built with semantic HTML5.</p>
    </footer>
  </body>
</html>`,
      },
    },
    {
      id: 'line-by-line-explanation',
      number: 13,
      title: 'Line-by-line explanation',
      level: 'Beginner',
      lineExplanations: [
        {
          lines: 'Line 1–2',
          explanation:
            '<!DOCTYPE html> selects HTML5 standards mode, and lang="en" helps screen readers choose the right pronunciation.',
        },
        {
          lines: 'Lines 3–7',
          explanation:
            'Configures UTF-8 character encoding, responsive mobile scaling, and the browser tab title.',
        },
        {
          lines: 'Lines 9–14',
          explanation:
            '<header> and <nav> group top-level navigation links with a descriptive aria-label.',
        },
        {
          lines: 'Lines 16–29',
          explanation:
            '<main> marks the unique primary content of the page (only one visible <main> per page), containing an <article> and nested <section>.',
        },
        {
          lines: 'Lines 31–33',
          explanation:
            '<footer> holds closing document metadata and secondary info.',
        },
      ],
    },
    {
      id: 'expected-output',
      number: 14,
      title: 'Expected output',
      level: 'Beginner',
      paragraphs: [
        'Opening index.html in a browser renders clean native typography with clickable anchor links (#overview, #topics), a bold H1 heading, a subheading, a bulleted list, and a footer—and passing it through the W3C HTML Validator reports zero errors.',
      ],
    },
    {
      id: 'real-world-applications',
      number: 15,
      title: 'Real-world applications',
      level: 'Beginner',
      bullets: [
        'Writing clean JSX in React components that preserves keyboard and screen-reader accessibility.',
        'Building SEO-friendly documentation, blogs, and landing pages.',
        'Creating reliable HTML forms that collect and validate user input before submitting to Express APIs.',
      ],
    },
    {
      id: 'common-mistakes',
      number: 16,
      title: 'Common mistakes',
      level: 'Beginner',
      bullets: [
        'Using <div onClick={...}> instead of <button> for interactive actions, breaking keyboard Tab/Enter access.',
        'Skipping heading levels (jumping from <h1> directly to <h4>) purely for visual font size—use CSS for sizing instead.',
        'Leaving the alt attribute empty or missing on meaningful <img> elements.',
        'Forgetting to associate <label for="id"> with <input id="id">.',
      ],
    },
    {
      id: 'debugging-tips',
      number: 17,
      title: 'Debugging tips',
      level: 'Beginner',
      bullets: [
        'Use Browser DevTools → Elements tab to inspect the live DOM tree (which shows how the browser repaired any unclosed tags).',
        'Test navigation using only the Tab and Enter keys to spot non-semantic clickable elements quickly.',
      ],
    },
    {
      id: 'best-practices',
      number: 18,
      title: 'Best practices',
      level: 'Intermediate',
      bullets: [
        'Keep one primary <h1> per page and nest <h2>–<h6> sequentially.',
        'Use <button> for in-page actions and <a href="..."> for navigation to URLs.',
        'Always include <meta name="viewport" content="width=device-width, initial-scale=1.0" /> in your root HTML shell.',
      ],
    },
    {
      id: 'practice-exercises',
      number: 19,
      title: 'Practice exercises',
      level: 'Beginner',
      bullets: [
        'Exercise 1: Build a semantic profile card using <article>, <header>, <h2>, <p>, and <ul>.',
        'Exercise 2: Build a login form with properly linked <label> and <input> elements for email and password, plus a submit <button>.',
      ],
    },
    {
      id: 'exercise-solutions',
      number: 20,
      title: 'Exercise solutions',
      level: 'Beginner',
      paragraphs: [
        'Reference solution for Exercise 2 (Accessible Login Form):',
      ],
      codeBlock: {
        language: 'html',
        filename: 'login-form-solution.html',
        code: `<form action="/api/auth/login" method="POST">
  <div>
    <label for="login-email">Email</label>
    <input id="login-email" name="email" type="email" required />
  </div>
  <div>
    <label for="login-password">Password</label>
    <input id="login-password" name="password" type="password" minlength="8" required />
  </div>
  <button type="submit">Sign In</button>
</form>`,
      },
    },
    {
      id: 'interview-questions',
      number: 21,
      title: 'Interview questions',
      level: 'Intermediate',
      qaList: [
        {
          question: 'Why does semantic HTML matter in modern React development?',
          level: 'Beginner',
          answer:
            'React renders HTML into the DOM. Using semantic tags like <button>, <nav>, <main>, and <label> ensures keyboard accessibility, screen reader clarity, and better SEO without extra JavaScript workarounds.',
        },
        {
          question: 'When should you use <button> vs <a>?',
          level: 'Beginner',
          answer:
            'Use <a href="..."> when navigating to another page, route, or anchor URL. Use <button> when triggering an action such as submitting a form, opening a modal, or toggling state.',
        },
        {
          question: 'What is the purpose of <!DOCTYPE html>?',
          level: 'Intermediate',
          answer:
            'It instructs browsers to parse and lay out the document in HTML5 standards mode rather than legacy quirks mode.',
        },
      ],
    },
    {
      id: 'quick-revision-summary',
      number: 22,
      title: 'Quick revision summary',
      level: 'Beginner',
      bullets: [
        'HTML defines document structure and meaning; CSS styles it; JS makes it interactive.',
        'Use semantic landmarks (<header>, <nav>, <main>, <article>, <footer>) over generic <div> tags.',
        'Pair every form input with a <label> and use native <button> and <a> elements appropriately.',
      ],
    },
    {
      id: 'next-recommended-lesson',
      number: 23,
      title: 'Next recommended lesson',
      level: 'Beginner',
      paragraphs: [
        'Once your semantic HTML structure is solid, move on to CSS Fundamentals & Box Model to learn how to control spacing, typography, and layout.',
      ],
    },
  ],
};
