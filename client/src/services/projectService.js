import { projectsData } from '../data/projects';

/**
 * Project Library Service
 */
export const projectService = {
  getAllProjects() {
    return projectsData;
  },

  getFeaturedProjects(limit = 3) {
    return projectsData.slice(0, limit);
  },
};
