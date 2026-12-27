import { SectionContainer } from "../../../layouts/sectionContainer/SectionContainer";
import { ProjectContainer } from "../../ui/section/projectContent/ProjectContent";
import { SectionContent } from "../../ui/section/sectionContent/SectionContent";
import { SectionHeader } from "../../ui/section/sectionHeader/SectionHeader";
import { projectsData } from "./worksData";

export const Works = ({
  className = "",
  id = "",
}: {
  className?: string;
  id?: string;
}) => {
  return (
    <SectionContainer id={id} className={`${className} overflow-scroll!`}>
      <SectionHeader>
        <SectionHeader.title title="Projects" />
      </SectionHeader>
      <SectionContent className="py-4">
        <ProjectContainer>
          {projectsData.map((project) => (
            <ProjectContainer.Project key={project.id} project={project} />
          ))}
        </ProjectContainer>
      </SectionContent>
    </SectionContainer>
  );
};
