import {
  ChartNoAxesColumnIncreasing,
  Cloud,
  Code2,
  Database,
  Server,
  Workflow,
} from "lucide-react";
import { EducationIcon } from "../../../assets/icons/EducationIcon";
import { PortfolioIconExp } from "../../../assets/icons/PortfolioIconExp";
import { SectionContainer } from "../../../layouts/sectionContainer/SectionContainer";
import { ResumeContent } from "../../ui/section/resumeContent/ResumeContent";
import { ResumeItem } from "../../ui/section/resumeContent/ResumeItem";
import { SectionContent } from "../../ui/section/sectionContent/SectionContent";
import { SectionHeader } from "../../ui/section/sectionHeader/SectionHeader";
import { ServiceContainer } from "../../ui/section/services/ServiceContainer";
import { SkillsContainer } from "../../ui/section/skillsContent/SkillsContainer";
import { educationData, experienceData } from "./resumeData";

export const Resume = ({
  className = "",
  id = "",
}: {
  className?: string;
  id?: string;
}) => {
  return (
    <SectionContainer
      id={id}
      className={`${className} justify-start! overflow-scroll!`}
    >
      <SectionHeader>
        <SectionHeader.title title="Resume" />
      </SectionHeader>
      <SectionContent className="py-4">
        <ResumeContent>
          <ResumeContent.section>
            <ResumeContent.sectionHeader title="EXPERIENCE">
              <ServiceContainer.icon className="p-0! text-[--primary-color]">
                <PortfolioIconExp className="w-8 h-8" />
              </ServiceContainer.icon>
            </ResumeContent.sectionHeader>

            <ResumeItem>
              {experienceData.map((experience) => (
                <ResumeItem.content
                  key={experience.id}
                  active={experience.active}
                >
                  <ResumeItem.header
                    date={experience.date}
                    active={experience.active}
                  />

                  <ResumeItem.title
                    position={experience.position}
                    company={experience.company}
                  />

                  <ResumeItem.description>
                    {experience.description}
                  </ResumeItem.description>
                </ResumeItem.content>
              ))}
            </ResumeItem>
          </ResumeContent.section>

          <ResumeContent.section className="after:content-none after:hidden ml-4">
            <ResumeContent.sectionHeader title="EDUCATION">
              <ServiceContainer.icon className="p-0! text-[--primary-color]">
                <EducationIcon className="w-8 h-8" />
              </ServiceContainer.icon>
            </ResumeContent.sectionHeader>
            <ResumeItem>
              {educationData.map((experience) => (
                <ResumeItem.content
                  key={experience.id}
                  active={experience.active}
                >
                  <ResumeItem.header
                    date={experience.date}
                    active={experience.active}
                  />

                  <ResumeItem.title
                    position={experience.position}
                    company={experience.company}
                  />

                  <ResumeItem.description>
                    {experience.description}
                  </ResumeItem.description>

                  <ResumeItem.action href={experience.href} target="_blank">
                    View Certificate
                  </ResumeItem.action>
                </ResumeItem.content>
              ))}
            </ResumeItem>
          </ResumeContent.section>
        </ResumeContent>
      </SectionContent>

      <SectionHeader>
        <SectionHeader.title title="Skills" />
      </SectionHeader>

      <SectionContent className="py-4">
        <ResumeContent>
          <ResumeContent.section>
            <Skills />
          </ResumeContent.section>
        </ResumeContent>
      </SectionContent>
    </SectionContainer>
  );
};

const Skills = () => {
  return (
    <SkillsContainer>
      <SkillsContainer.skill>
        <SkillsContainer.icon>
          <Code2 size={25} />
        </SkillsContainer.icon>

        <SkillsContainer.title number="01" title="Front-end Development" />

        <SkillsContainer.description>
          Building modern and responsive user interfaces using modern web
          technologies and frameworks.
        </SkillsContainer.description>

        <SkillsContainer.technologies
          technologies={[
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "Material UI",
            "Tailwind CSS",
          ]}
        />
      </SkillsContainer.skill>

      <SkillsContainer.skill>
        <SkillsContainer.icon>
          <Server size={25} />
        </SkillsContainer.icon>

        <SkillsContainer.title number="02" title="Back-end Development" />

        <SkillsContainer.description>
          Developing robust APIs, backend services and scalable application
          architectures.
        </SkillsContainer.description>

        <SkillsContainer.technologies
          technologies={[
            "Java",
            "Spring Boot",
            "Node.js",
            "Express.js",
            "NestJS",
            "JUnit",
          ]}
        />
      </SkillsContainer.skill>

      <SkillsContainer.skill>
        <SkillsContainer.icon>
          <Database size={25} />
        </SkillsContainer.icon>

        <SkillsContainer.title number="03" title="Data Engineering" />

        <SkillsContainer.description>
          Building data pipelines and processing large datasets for data-driven
          solutions.
        </SkillsContainer.description>

        <SkillsContainer.technologies
          technologies={[
            "Python",
            "PySpark",
            "Databricks",
            "SQL",
            "Apache Spark",
          ]}
        />
      </SkillsContainer.skill>

      <SkillsContainer.skill>
        <SkillsContainer.icon>
          <ChartNoAxesColumnIncreasing size={25} />
        </SkillsContainer.icon>

        <SkillsContainer.title number="04" title="Data Analytics & BI" />

        <SkillsContainer.description>
          Analyzing data and developing insightful dashboards and business
          intelligence solutions.
        </SkillsContainer.description>

        <SkillsContainer.technologies
          technologies={["Power BI", "SQL", "Dimensional Modeling"]}
        />
      </SkillsContainer.skill>

      <SkillsContainer.skill>
        <SkillsContainer.icon>
          <Workflow size={25} />
        </SkillsContainer.icon>

        <SkillsContainer.title number="05" title="Databases & ORM" />

        <SkillsContainer.description>
          Designing and managing relational databases and data persistence
          solutions.
        </SkillsContainer.description>

        <SkillsContainer.technologies
          technologies={[
            "PostgreSQL",
            "MySQL",
            "SQL Server",
            "Prisma ORM",
            "Firebase",
            "Supabase",
          ]}
        />
      </SkillsContainer.skill>

      <SkillsContainer.skill>
        <SkillsContainer.icon>
          <Cloud size={25} />
        </SkillsContainer.icon>

        <SkillsContainer.title number="06" title="Cloud & Tools" />

        <SkillsContainer.description>
          Leveraging cloud infrastructure and development tools to build and
          deploy applications.
        </SkillsContainer.description>

        <SkillsContainer.technologies
          technologies={[
            "AWS",
            "S3",
            "IVS",
            "EventBridge",
            "CloudWatch",
            "Git",
            "Microsoft Azure",
          ]}
        />
      </SkillsContainer.skill>
    </SkillsContainer>
  );
};
