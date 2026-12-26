import { createContext, useState } from "react";

export type ProjectStatus = "completed" | "development";

export type ProjectMedia =
  | {
      type: "image";
      src: string;
      alt?: string;
    }
  | {
      type: "video";
      src: string;
      poster?: string;
    };

export interface ProjectData {
  id: number;
  title: string;
  category: string;
  type: string;
  status: ProjectStatus;
  description: string;
  thumbnail: string;
  technologies: string[];
  media: ProjectMedia[];
  githubUrl?: string;
}

// Context
interface ProjectsContextType {
  openProject: (project: ProjectData) => void;
  closeProject: () => void;
  selectedProject: ProjectData | null;
}

export const ProjectsContext = createContext<ProjectsContextType | null>(null);

export const ProjectContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(
    null,
  );

  const openProject = (project: ProjectData) => {
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };
  return (
    <ProjectsContext.Provider
      value={{ openProject, closeProject, selectedProject }}
    >
      {children}
    </ProjectsContext.Provider>
  );
};
