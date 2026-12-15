import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  ListTree,
  PanelLeft,
} from 'lucide-react';
import { courseService } from '../../services/courseService';
import { useLearning } from '../../context/LearningContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { useReadingProgress } from '../../hooks/useReadingProgress';
import { getAdjacentLessons } from '../../utils/lessonHelpers';
import { MainLayout } from '../../components/layout/MainLayout';
import { Sidebar } from '../../components/layout/Sidebar';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { ProgressBar } from '../../components/common/ProgressBar';
import { CodeBlock } from '../../components/common/CodeBlock';
import { TableOfContents } from '../../components/learning/TableOfContents';
import { LessonNavigation } from '../../components/learning/LessonNavigation';
import styles from './LessonReaderPage.module.css';

const levelBadgeVariant = {
  Beginner: 'success',
  Intermediate: 'blue',
  Advanced: 'accent',
};

export function LessonReaderPage() {
  const { courseSlug, lessonSlug } = useParams();
  const articleRef = useRef(null);

  const [leftDrawerOpen, setLeftDrawerOpen] = useState(false);
  const [rightDrawerOpen, setRightDrawerOpen] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [openQuestions, setOpenQuestions] = useState({});

  const {
    recordLessonView,
    toggleLessonComplete,
    isLessonCompleted,
    getCourseProgress,
  } = useLearning();

  const context = courseService.getLessonContext(courseSlug, lessonSlug);
  const course = context?.course || null;
  const module = context?.module || null;
  const lesson = context?.lesson || null;
  const content = context?.content || null;

  useDocumentTitle(lesson ? `${lesson.title} — ${course.title}` : 'Lesson Not Found');

  // Record view history ONLY (never marks the lesson completed)
  useEffect(() => {
    if (!lesson || !course) return;
    recordLessonView({
      lessonId: lesson.id,
      courseSlug: course.slug,
      lessonSlug: lesson.slug,
      title: lesson.title,
      courseTitle: course.title,
    });
    setShowSolution(false);
    setOpenQuestions({});
    setLeftDrawerOpen(false);
    setRightDrawerOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [lesson?.id, course?.slug, recordLessonView]);

  const tocItems = useMemo(() => {
    if (!content?.sections) return [];
    return content.sections.map((sec) => ({
      id: sec.id,
      title: sec.title,
    }));
  }, [content]);

  const sectionIds = useMemo(() => tocItems.map((item) => item.id), [tocItems]);
  const activeSectionId = useScrollSpy(sectionIds);
  const readingProgress = useReadingProgress(articleRef);

  if (!context) {
    return (
      <MainLayout>
        <div className={`container ${styles.notFound}`}>
          <h1>Lesson Not Found</h1>
          <p>
            We couldn&apos;t locate this lesson inside our curriculum. Browse all
            learning paths to select an active course.
          </p>
          <Button to="/learning-paths" variant="primary" icon={ArrowLeft}>
            Browse Learning Paths
          </Button>
        </div>
      </MainLayout>
    );
  }

  const completed = isLessonCompleted(lesson.id);
  const courseStats = getCourseProgress(course);
  const { prevLesson, nextLesson } = getAdjacentLessons(course, lesson.slug);

  const toggleInterviewQuestion = (idx) => {
    setOpenQuestions((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <MainLayout hideFooter>
      <div className={styles.readerShell}>
        {/* Mobile Panel Controls */}
        <div className={styles.mobileBar}>
          <button
            type="button"
            className={styles.mobilePanelBtn}
            onClick={() => setLeftDrawerOpen(true)}
          >
            <PanelLeft size={16} aria-hidden="true" />
            <span>Course Menu</span>
          </button>
          <span className={styles.mobileProgressText}>
            {readingProgress}% read
          </span>
          <button
            type="button"
            className={styles.mobilePanelBtn}
            onClick={() => setRightDrawerOpen(true)}
          >
            <ListTree size={16} aria-hidden="true" />
            <span>Contents</span>
          </button>
        </div>

        <div className={`container ${styles.threeCol}`}>
          {/* LEFT: Course Sidebar */}
          <Sidebar
            title={course.title}
            subtitle={`${courseStats.completedCount}/${courseStats.totalLessons} lessons completed`}
            isOpen={leftDrawerOpen}
            onClose={() => setLeftDrawerOpen(false)}
            position="left"
            ariaLabel="Course module navigation"
          >
            <div className={styles.sidebarProgress}>
              <ProgressBar
                value={courseStats.progressPercent}
                showPercentage={false}
                size="sm"
                variant={
                  courseStats.progressPercent === 100 &&
                  courseStats.totalLessons > 0
                    ? 'success'
                    : 'accent'
                }
              />
            </div>

            <Link
              to={`/learning-paths/${course.slug}`}
              className={styles.syllabusBackLink}
            >
              <ArrowLeft size={13} aria-hidden="true" />
              Course Syllabus
            </Link>

            <div className={styles.moduleNav}>
              {course.modules.map((mod) => (
                <div key={mod.id} className={styles.modGroup}>
                  <h3 className={styles.modTitle}>{mod.title}</h3>
                  <ul className={styles.modLessons}>
                    {mod.lessons.map((item) => {
                      const isActive = item.id === lesson.id;
                      const isDone = isLessonCompleted(item.id);
                      return (
                        <li key={item.id}>
                          <Link
                            to={`/learn/${course.slug}/${item.slug}`}
                            className={`${styles.navLessonLink} ${
                              isActive ? styles.activeLesson : ''
                            }`}
                          >
                            <span
                              className={`${styles.navLessonIcon} ${
                                isDone ? styles.navLessonDone : ''
                              }`}
                            >
                              {isDone ? (
                                <CheckCircle2 size={15} />
                              ) : (
                                <Circle size={15} />
                              )}
                            </span>
                            <span className={styles.navLessonTitle}>
                              {item.title}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </Sidebar>

          {/* CENTER: Main Lesson Reader */}
          <article key={lesson.id} ref={articleRef} className={styles.centerArticle}>
            <Breadcrumbs
              items={[
                { label: 'Learning Paths', to: '/learning-paths' },
                { label: course.title, to: `/learning-paths/${course.slug}` },
                { label: lesson.title },
              ]}
            />

            <header className={styles.lessonHeader}>
              <div className={styles.headerBadges}>
                <Badge variant={levelBadgeVariant[lesson.difficulty] || 'default'}>
                  {lesson.difficulty}
                </Badge>
                <span className={styles.headerMeta}>
                  <Clock size={14} aria-hidden="true" />
                  {lesson.estimatedReadingTime}
                </span>
                <span className={styles.headerMeta}>
                  <BookOpen size={14} aria-hidden="true" />
                  {module?.title}
                </span>
              </div>

              <h1 className={styles.lessonTitle}>{lesson.title}</h1>
              <p className={styles.lessonIntro}>{lesson.summary}</p>

              <div className={styles.headerActions}>
                <Button
                  variant={completed ? 'secondary' : 'primary'}
                  size="md"
                  icon={completed ? CheckCircle2 : Circle}
                  onClick={() => toggleLessonComplete(lesson)}
                >
                  {completed ? 'Completed (Click to Undo)' : 'Mark as Completed'}
                </Button>
              </div>
            </header>

            {content ? (
              <div className={styles.sectionsWrap}>
                {/* Key Terminology */}
                {content.keyTerms?.length > 0 && (
                  <section className={styles.glossaryBox}>
                    <h2 className={styles.glossaryTitle}>Key Terminology</h2>
                    <dl className={styles.glossaryGrid}>
                      {content.keyTerms.map((item) => (
                        <div key={item.term} className={styles.glossaryItem}>
                          <dt>{item.term}</dt>
                          <dd>{item.definition}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                )}

                {/* All 23 Structured Sections */}
                {content.sections.map((section) => {
                  const isExerciseSolution =
                    section.id === 'exercise-solutions';
                  return (
                    <section
                      key={section.id}
                      id={section.id}
                      className={styles.lessonSection}
                    >
                      <div className={styles.secHeadingRow}>
                        <h2 className={styles.secHeading}>
                          <span className={styles.secNumber}>
                            {section.number}.
                          </span>
                          {section.title}
                        </h2>
                        {section.level && (
                          <Badge
                            variant={levelBadgeVariant[section.level] || 'default'}
                            size="sm"
                          >
                            {section.level}
                          </Badge>
                        )}
                      </div>

                      {isExerciseSolution ? (
                        <div className={styles.solutionBox}>
                          <Button
                            variant="secondary"
                            size="sm"
                            icon={showSolution ? EyeOff : Eye}
                            onClick={() => setShowSolution((prev) => !prev)}
                          >
                            {showSolution
                              ? 'Hide Reference Solution'
                              : 'Reveal Exercise Solution'}
                          </Button>
                          {showSolution && (
                            <div className={styles.solutionReveal}>
                              {section.paragraphs?.map((para, idx) => (
                                <p key={idx} className={styles.paragraph}>
                                  {para}
                                </p>
                              ))}
                              {section.codeBlock && (
                                <CodeBlock
                                  code={section.codeBlock.code}
                                  language={section.codeBlock.language}
                                  filename={section.codeBlock.filename}
                                />
                              )}
                            </div>
                          )}
                        </div>
                      ) : (
                        <>
                          {section.paragraphs?.map((para, idx) => (
                            <p key={idx} className={styles.paragraph}>
                              {para}
                            </p>
                          ))}

                          {section.bullets?.length > 0 && (
                            <ul className={styles.bulletList}>
                              {section.bullets.map((bullet) => (
                                <li key={bullet}>{bullet}</li>
                              ))}
                            </ul>
                          )}

                          {section.diagram && (
                            <div className={styles.diagramWrap}>
                              <CodeBlock
                                code={section.diagram.code}
                                language={section.diagram.language || 'text'}
                                filename={section.diagram.title}
                                showLineNumbers={false}
                              />
                            </div>
                          )}

                          {section.codeBlock && (
                            <CodeBlock
                              code={section.codeBlock.code}
                              language={section.codeBlock.language}
                              filename={section.codeBlock.filename}
                            />
                          )}

                          {section.lineExplanations?.length > 0 && (
                            <div className={styles.lineExplainList}>
                              {section.lineExplanations.map((item) => (
                                <div
                                  key={item.lines}
                                  className={styles.lineExplainItem}
                                >
                                  <span className={styles.lineTag}>
                                    {item.lines}
                                  </span>
                                  <p className={styles.lineDesc}>
                                    {item.explanation}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {section.qaList?.length > 0 && (
                            <div className={styles.qaList}>
                              {section.qaList.map((qa, idx) => {
                                const isOpen = Boolean(openQuestions[idx]);
                                return (
                                  <div key={qa.question} className={styles.qaCard}>
                                    <button
                                      type="button"
                                      className={styles.qaTrigger}
                                      onClick={() => toggleInterviewQuestion(idx)}
                                      aria-expanded={isOpen}
                                    >
                                      <span className={styles.qaQuestion}>
                                        {qa.question}
                                      </span>
                                      <span className={styles.qaRight}>
                                        <Badge
                                          variant={
                                            levelBadgeVariant[qa.level] ||
                                            'default'
                                          }
                                          size="sm"
                                        >
                                          {qa.level}
                                        </Badge>
                                        {isOpen ? (
                                          <ChevronUp size={16} />
                                        ) : (
                                          <ChevronDown size={16} />
                                        )}
                                      </span>
                                    </button>
                                    {isOpen && (
                                      <div className={styles.qaAnswer}>
                                        {qa.answer}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </>
                      )}
                    </section>
                  );
                })}

                {/* Official Documentation References */}
                {content.officialDocs?.length > 0 && (
                  <section className={styles.docsBox}>
                    <h3>Official Documentation</h3>
                    <ul className={styles.docsList}>
                      {content.officialDocs.map((doc) => (
                        <li key={doc.url}>
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noreferrer"
                            className={styles.docLink}
                          >
                            <span>{doc.label}</span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            ) : (
              /* Graceful preview for upcoming lessons in Courses 2–8 */
              <div className={`${styles.previewCard} surface-card`}>
                <Badge variant="blue" size="sm">
                  Curriculum Preview
                </Badge>
                <h2>Full 23-Section Lesson Coming in Batch Authoring</h2>
                <p>
                  This lesson outline is part of the structured{' '}
                  <strong>{course.title}</strong> syllabus. Full conceptual
                  walkthroughs, interactive examples, and exercises are being
                  authored in curated batches.
                </p>
                <div className={styles.previewActions}>
                  <Button
                    to="/learn/web-foundations/how-the-web-works"
                    variant="primary"
                  >
                    Read Full Lesson: How the Web Works
                  </Button>
                  <Button
                    to="/learn/web-foundations/html-fundamentals"
                    variant="secondary"
                  >
                    Read Full Lesson: HTML Fundamentals
                  </Button>
                </div>
              </div>
            )}

            {/* Bottom Completion CTA + Prev/Next */}
            <div className={styles.bottomActionBar}>
              <Button
                variant={completed ? 'secondary' : 'primary'}
                size="md"
                icon={completed ? CheckCircle2 : Circle}
                onClick={() => toggleLessonComplete(lesson)}
              >
                {completed ? 'Lesson Completed' : 'Mark Lesson as Completed'}
              </Button>
            </div>

            <LessonNavigation
              prevLesson={prevLesson}
              nextLesson={nextLesson}
              courseSlug={course.slug}
            />
          </article>

          {/* RIGHT: Table of Contents & Reading Progress */}
          <Sidebar
            title="Lesson Overview"
            subtitle={lesson.estimatedReadingTime}
            isOpen={rightDrawerOpen}
            onClose={() => setRightDrawerOpen(false)}
            position="right"
            ariaLabel="Lesson reading progress and table of contents"
          >
            <div className={styles.rightStack}>
              <ProgressBar
                value={readingProgress}
                label="Reading progress"
                size="sm"
              />

              <div className={styles.lessonMetaBox}>
                <div className={styles.metaRow}>
                  <span>Status</span>
                  <Badge variant={completed ? 'success' : 'default'} size="sm">
                    {completed ? 'Completed' : 'In Progress'}
                  </Badge>
                </div>
                <div className={styles.metaRow}>
                  <span>Level</span>
                  <span className={styles.metaVal}>{lesson.difficulty}</span>
                </div>
                <div className={styles.metaRow}>
                  <span>Duration</span>
                  <span className={styles.metaVal}>
                    {lesson.estimatedReadingTime}
                  </span>
                </div>
              </div>

              {tocItems.length > 0 && (
                <TableOfContents
                  items={tocItems}
                  activeId={activeSectionId}
                  onNavigate={() => setRightDrawerOpen(false)}
                />
              )}
            </div>
          </Sidebar>
        </div>
      </div>
    </MainLayout>
  );
}
