# MERN Learning Platform (Configurable via `client/src/config/brand.js`)

A structured, beginner-friendly educational platform for mastering web development and the MERN stack (`MongoDB`, `Express.js`, `React.js`, `Node.js`) — built with React, Vite, React Router, and Vanilla CSS Modules.

## Project Structure

- `client/` — Frontend React + Vite application
  - `src/config/` — Centralized brand and navigation configuration
  - `src/styles/` — Vanilla CSS design tokens, reset, and global styles
  - `src/data/` — Normalized courses, roadmap, projects, and public creator data
  - `src/content/` — Structured 23-section lessons and lesson registry
  - `src/services/` — Service abstraction layer (mock + `localStorage` in Milestone 1)
  - `src/context/` — Shared learner progress state (`LearningContext`)
  - `src/components/` — Reusable common, layout, dashboard, and learning UI components
  - `src/pages/` — Route pages (`/`, `/dashboard`, `/learning-paths`, `/learning-paths/:courseSlug`, `/roadmap`, `/projects`, `/learn/:courseSlug/:lessonSlug`)

## Local Development

```bash
cd client
npm install
npm run dev
```

## Production Build

```bash
cd client
npm run build
npm run preview
```
