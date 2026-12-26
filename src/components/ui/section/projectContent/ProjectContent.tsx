import { ArrowUpRight, Play } from "lucide-react";

import ProjectsStyles from "./ProjectContainer.module.css";
import type { ProjectData } from "../../../../context/ProjectContext";
import { useProjects } from "../../../../hooks/useProjects";

// Main Container
const ProjectsContainer = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={`${ProjectsStyles.container} ${className}`}>{children}</div>
  );
};

// Project Card
const Project = ({
  project,
  className = "",
}: {
  project: ProjectData;
  className?: string;
}) => {
  const { openProject } = useProjects();

  const hasVideo = project.media.some((item) => item.type === "video");

  return (
    <button
      type="button"
      onClick={() => openProject(project)}
      className={`${ProjectsStyles.card} ${className}`}
      aria-label={`View details of ${project.title}`}
    >
      <div className={ProjectsStyles.thumbnail}>
        <img src={project.thumbnail} alt={project.title} loading="lazy" />

        <span
          className={`${ProjectsStyles.status} ${
            project.status === "development"
              ? ProjectsStyles.development
              : ProjectsStyles.completed
          }`}
        >
          <span className={ProjectsStyles.statusDot} />
          {project.status === "development" ? "In Development" : "Completed"}
        </span>

        {hasVideo && (
          <div className={ProjectsStyles.playButton}>
            <Play size={24} fill="currentColor" />
          </div>
        )}

        <div className={ProjectsStyles.imageOverlay}>
          <span>View Details</span>
          <ArrowUpRight size={18} />
        </div>
      </div>

      <div className={ProjectsStyles.cardContent}>
        <div className="flex items-center justify-between gap-3">
          <h3>{project.title}</h3>
          <ArrowUpRight size={19} className={ProjectsStyles.cardArrow} />
        </div>

        <p>
          {project.type} · {project.category}
        </p>
      </div>
    </button>
  );
};

export const ProjectContainer = Object.assign(ProjectsContainer, {
  Project,
});
