import { useContext, useEffect } from "react";
import { ProjectsContext } from "../../../context/ProjectContext";
import ProjectsStyles from "./ProjectContainer.module.css";
import { ExternalLink, GitFork, Layers, X } from "lucide-react";
import { Carousel } from "../carousel/Carousel";
// Modal
export const ProjectModal = () => {
  const { selectedProject, closeProject } = useContext(ProjectsContext)!;
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeProject();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [closeProject]);
  if (selectedProject) {
    return (
      <div
        className={ProjectsStyles.modalOverlay}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            closeProject();
          }
        }}
      >
        <div
          className={ProjectsStyles.modal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
        >
          <button
            type="button"
            className={ProjectsStyles.closeButton}
            onClick={closeProject}
            aria-label="Close modal"
          >
            <X size={24} />
          </button>

          <div className={ProjectsStyles.modalMedia}>
            <Carousel
              images={selectedProject.media.filter(
                (item): item is Extract<typeof item, { type: "image" }> =>
                  item.type === "image",
              )}
              title={selectedProject.title}
            />
            {selectedProject.media.map((item, index) => (
              <div
                key={`${selectedProject.id}-${index}`}
                className={ProjectsStyles.mediaItem}
              >
                {item.type === "image" ? (
                  <></>
                ) : (
                  <video
                    src={item.src}
                    poster={item.poster || selectedProject.thumbnail}
                    controls
                    preload="metadata"
                    playsInline
                  >
                    Your browser does not support video playback.
                  </video>
                )}
              </div>
            ))}
          </div>

          <div className={ProjectsStyles.modalContent}>
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h2 id="project-title">{selectedProject.title}</h2>

              <span
                className={`${ProjectsStyles.status} ${
                  selectedProject.status === "development"
                    ? ProjectsStyles.development
                    : ProjectsStyles.completed
                }`}
              >
                <span className={ProjectsStyles.statusDot} />
                {selectedProject.status === "development"
                  ? "In Development"
                  : "Completed"}
              </span>
            </div>

            <p className={ProjectsStyles.projectCategory}>
              {selectedProject.type} · {selectedProject.category}
            </p>

            <p className={ProjectsStyles.projectDescription}>
              {selectedProject.description}
            </p>

            <div className={ProjectsStyles.technologiesSection}>
              <div className="flex items-center gap-2">
                <Layers size={19} />
                <h3>Technologies</h3>
              </div>

              <div className={ProjectsStyles.technologies}>
                {selectedProject.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>

            {selectedProject.githubUrl && (
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={ProjectsStyles.githubLink}
              >
                <GitFork size={22} />
                <span>View on GitHub</span>
                <ExternalLink size={17} />
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }
  <></>;
};
