import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Compass,
  Database,
  ExternalLink,
  Layers,
  Map,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserCheck,
} from 'lucide-react';
import { brandConfig } from '../../config/brand';
import { publicOwnerProfile } from '../../data/ownerProfile';
import { courseService } from '../../services/courseService';
import { projectService } from '../../services/projectService';
import { useLearning } from '../../context/LearningContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { MainLayout } from '../../components/layout/MainLayout';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { CourseCard } from '../../components/learning/CourseCard';
import { ProjectCard } from '../../components/learning/ProjectCard';
import styles from './HomePage.module.css';

const mernPillars = [
  {
    letter: 'M',
    name: 'MongoDB',
    role: 'Document Database',
    description:
      'Store application data as flexible BSON documents and query efficiently with Mongoose schemas, indexes, and aggregation pipelines.',
    icon: Database,
    to: '/learning-paths/mongodb',
  },
  {
    letter: 'E',
    name: 'Express.js',
    role: 'Web API Framework',
    description:
      'Structure clean REST APIs with modular routing, middleware pipelines, input validation, and centralized error handling.',
    icon: Server,
    to: '/learning-paths/express-js',
  },
  {
    letter: 'R',
    name: 'React.js',
    role: 'Component UI Library',
    description:
      'Build predictable, interactive interfaces with reusable components, hooks, React Router, and clean state architecture.',
    icon: Layers,
    to: '/learning-paths/react-js',
  },
  {
    letter: 'N',
    name: 'Node.js',
    role: 'JavaScript Runtime',
    description:
      'Run JavaScript on the server with non-blocking I/O, event-loop mastery, file streams, and environment configuration.',
    icon: Terminal,
    to: '/learning-paths/node-js',
  },
];

const platformFeatures = [
  {
    title: 'Zero-Assumption Explanations',
    description:
      'Every lesson answers what a concept is, why it exists, how it works internally, and where production teams use it.',
    icon: BookOpen,
  },
  {
    title: '23-Section Lesson Standard',
    description:
      'Consistent depth across concepts: real-world analogies, progressive code examples, line-by-line walkthroughs, and expected outputs.',
    icon: Code2,
  },
  {
    title: 'Guided Dependency Roadmap',
    description:
      'See what to learn first, what comes next, and why each prerequisite unlocks the next layer of the stack.',
    icon: Map,
  },
  {
    title: 'Real-World Project Tracks',
    description:
      'Move beyond toy snippets by building portfolios, task managers, JWT auth systems, e-commerce, and real-time apps.',
    icon: Rocket,
  },
  {
    title: 'Debugging & Interview Prep',
    description:
      'Every lesson highlights common beginner mistakes, debugging habits, practice exercises, and technical interview questions.',
    icon: ShieldCheck,
  },
  {
    title: 'Live Progress Tracking',
    description:
      'Track completed lessons, resume exactly where you left off, and monitor progress across all eight learning paths.',
    icon: Compass,
  },
];

export function HomePage() {
  useDocumentTitle();
  const { getCourseProgress } = useLearning();
  const allCourses = courseService.getAllCourses();
  const previewCourses = allCourses.slice(0, 4);
  const featuredProjects = projectService.getFeaturedProjects(3);

  return (
    <MainLayout>
      {/* 1. Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <Badge variant="accent" size="md">
            <Sparkles size={13} aria-hidden="true" />
            {brandConfig.statusBadge} • {brandConfig.versionLabel}
          </Badge>

          <h1 className={styles.heroTitle}>
            {brandConfig.tagline}
          </h1>

          <p className={styles.heroSubtitle}>
            {brandConfig.name} is a structured engineering curriculum built to take you
            from how the web works to full-stack MERN production systems—explaining{' '}
            <strong>why</strong> concepts exist, <strong>how</strong> they run, and{' '}
            <strong>where</strong> they fit.
          </p>

          <div className={styles.heroActions}>
            <Button
              to="/learning-paths"
              variant="primary"
              size="lg"
              iconRight={ArrowRight}
            >
              Start Learning
            </Button>
            <Button
              to="/roadmap"
              variant="secondary"
              size="lg"
              icon={Map}
            >
              Explore Roadmap
            </Button>
            <Button to="/dashboard" variant="ghost" size="lg">
              Open Dashboard
            </Button>
          </div>

          <div className={styles.heroMetrics}>
            <div className={styles.metricItem}>
              <span className={styles.metricValue}>{allCourses.length}</span>
              <span className={styles.metricLabel}>Structured Paths</span>
            </div>
            <div className={styles.metricDivider} />
            <div className={styles.metricItem}>
              <span className={styles.metricValue}>23</span>
              <span className={styles.metricLabel}>Sections per Lesson</span>
            </div>
            <div className={styles.metricDivider} />
            <div className={styles.metricItem}>
              <span className={styles.metricValue}>8</span>
              <span className={styles.metricLabel}>Capstone &amp; Core Projects</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Platform Introduction */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.introBanner}>
            <div>
              <span className={styles.eyebrow}>Platform Philosophy</span>
              <h2 className={styles.sectionTitle}>
                Built like real engineering documentation, taught for clarity.
              </h2>
            </div>
            <p className={styles.introText}>
              Most tutorials jump straight to copying code without explaining the
              underlying mechanics. {brandConfig.name} pairs beginner-friendly mental
              models with working source code, line-by-line breakdowns, common
              mistakes, and interview readiness—so every concept sticks.
            </p>
          </div>
        </div>
      </section>

      {/* 3. MERN Technology Stack Showcase */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>The Stack</span>
              <h2 className={styles.sectionTitle}>Four Technologies. One Unified Language.</h2>
            </div>
            <Button to="/roadmap" variant="outline" size="sm" iconRight={ArrowRight}>
              See Full Roadmap
            </Button>
          </div>

          <div className={styles.mernGrid}>
            {mernPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Link
                  key={pillar.name}
                  to={pillar.to}
                  className={`${styles.mernCard} surface-card`}
                >
                  <div className={styles.mernTop}>
                    <span className={styles.mernLetter}>{pillar.letter}</span>
                    <Icon size={18} className={styles.mernIcon} aria-hidden="true" />
                  </div>
                  <h3 className={styles.mernTitle}>{pillar.name}</h3>
                  <span className={styles.mernRole}>{pillar.role}</span>
                  <p className={styles.mernDesc}>{pillar.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Learning Path Overview */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>Curriculum</span>
              <h2 className={styles.sectionTitle}>Structured Learning Paths</h2>
              <p className={styles.sectionDesc}>
                Progress step-by-step from browser mechanics to production MERN systems.
              </p>
            </div>
            <Button
              to="/learning-paths"
              variant="secondary"
              size="sm"
              iconRight={ArrowRight}
            >
              View All {allCourses.length} Paths
            </Button>
          </div>

          <div className={styles.pathsGrid}>
            {previewCourses.map((course) => {
              const stats = getCourseProgress(course);
              return (
                <CourseCard
                  key={course.id}
                  course={course}
                  completedCount={stats.completedCount}
                  totalLessons={stats.totalLessons}
                  progressPercent={stats.progressPercent}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Platform Features */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>Why {brandConfig.name}</span>
              <h2 className={styles.sectionTitle}>Designed for Deep Comprehension</h2>
            </div>
          </div>

          <div className={styles.featuresGrid}>
            {platformFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className={`${styles.featureCard} surface-card`}>
                  <span className={styles.featureIcon} aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureDesc}>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Project Showcase */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>Hands-On Practice</span>
              <h2 className={styles.sectionTitle}>Build Real-World Applications</h2>
              <p className={styles.sectionDesc}>
                Apply every phase through progressively challenging engineering projects.
              </p>
            </div>
            <Button to="/projects" variant="secondary" size="sm" iconRight={ArrowRight}>
              Explore All Projects
            </Button>
          </div>

          <div className={styles.projectsGrid}>
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Meet the Creator Preview (Public Fields Only) */}
      <section className={styles.section}>
        <div className="container">
          <div className={`${styles.creatorCard} surface-card`}>
            <div className={styles.creatorInfo}>
              <div className={styles.creatorBadgeRow}>
                <Badge variant="blue" size="sm">
                  <UserCheck size={13} aria-hidden="true" />
                  Meet the Creator
                </Badge>
                <span className={styles.creatorLocation}>
                  {publicOwnerProfile.academicSummary}
                </span>
              </div>

              <h2 className={styles.creatorName}>{publicOwnerProfile.displayName}</h2>
              <p className={styles.creatorRole}>{publicOwnerProfile.designation}</p>
              <p className={styles.creatorBio}>{publicOwnerProfile.bio}</p>

              <div className={styles.creatorTags}>
                {publicOwnerProfile.focusAreas.map((skill) => (
                  <Badge key={skill} variant="default" size="sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className={styles.creatorLinks}>
              {publicOwnerProfile.publicLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.creatorLinkBtn}
                >
                  <span>{link.label}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              ))}
              <Button
                to="/learn/web-foundations/how-the-web-works"
                variant="primary"
                size="md"
                iconRight={ArrowRight}
              >
                Read First Lesson
              </Button>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
