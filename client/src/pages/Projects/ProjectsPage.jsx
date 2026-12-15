import { useMemo, useState } from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { projectService } from '../../services/projectService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { MainLayout } from '../../components/layout/MainLayout';
import { PageHeader } from '../../components/common/PageHeader';
import { SearchBar } from '../../components/common/SearchBar';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { ProjectCard } from '../../components/learning/ProjectCard';
import styles from './ProjectsPage.module.css';

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Capstone'];

export function ProjectsPage() {
  useDocumentTitle('Projects Library');
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const allProjects = projectService.getAllProjects();

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects.filter((proj) => {
      const matchesDiff =
        difficulty === 'All' || proj.difficulty === difficulty;
      const matchesQuery =
        !q ||
        proj.title.toLowerCase().includes(q) ||
        proj.description.toLowerCase().includes(q) ||
        proj.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesDiff && matchesQuery;
    });
  }, [allProjects, query, difficulty]);

  return (
    <MainLayout>
      <div className={`container ${styles.page}`}>
        <PageHeader
          eyebrow="Applied Engineering"
          title="Project Library"
          description="Turn conceptual knowledge into portfolio-grade applications. Each project reinforces specific layers of the MERN stack."
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
        />

        <div className={styles.controls}>
          <div className={styles.searchWrap}>
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search projects by name or stack (e.g., JWT, Socket.io)..."
              ariaLabel="Search projects"
            />
          </div>

          <div className={styles.filters} role="group" aria-label="Project difficulty filter">
            {DIFFICULTIES.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setDifficulty(level)}
                className={`${styles.filterBtn} ${
                  difficulty === level ? styles.activeFilter : ''
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className={styles.grid}>
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onInspect={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>No projects match &ldquo;{query}&rdquo;.</p>
          </div>
        )}

        <Modal
          isOpen={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
          title={selectedProject?.title || ''}
          subtitle={
            selectedProject
              ? `${selectedProject.difficulty} • Estimated ${selectedProject.estimatedTime}`
              : ''
          }
        >
          {selectedProject && (
            <div className={styles.modalContent}>
              <p className={styles.modalDesc}>{selectedProject.description}</p>

              <div className={styles.modalSection}>
                <h3>Technology Stack</h3>
                <div className={styles.tagList}>
                  {selectedProject.techStack.map((tech) => (
                    <Badge key={tech} variant="blue" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className={styles.modalSection}>
                <h3>Learning Objectives</h3>
                <ul className={styles.objList}>
                  {selectedProject.objectives.map((obj) => (
                    <li key={obj}>
                      <CheckCircle2 size={15} className={styles.checkIcon} aria-hidden="true" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.modalSection}>
                <h3>Expected Deliverables</h3>
                <ul className={styles.simpleList}>
                  {selectedProject.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.modalMeta}>
                <Clock size={14} aria-hidden="true" />
                <span>
                  Prerequisites: {selectedProject.prerequisites.join(', ')}
                </span>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </MainLayout>
  );
}
