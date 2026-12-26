import { useContext } from "react";
import { ProjectsContext } from "../context/ProjectContext";

export const useProjects = () => {
  const context = useContext(ProjectsContext);

  if (!context) {
    throw new Error("Project components must be used inside ProjectsContainer");
  }

  return context;
};
