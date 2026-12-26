import { DatabaseIcon } from "../../../assets/icons/DatabaseIcon";
import { DataEngineeringIcon } from "../../../assets/icons/DataEngineeringIcon";
import { HTML5Icon } from "../../../assets/icons/HTML5Icon";
import { NodeIcon } from "../../../assets/icons/NodeIcon";
import { useMediaQuery } from "../../../hooks/useMediaQuery";
import { SectionContainer } from "../../../layouts/sectionContainer/SectionContainer";
import { SectionContent } from "../../ui/section/sectionContent/SectionContent";
import { SectionHeader } from "../../ui/section/sectionHeader/SectionHeader";
import { ServiceContainer } from "../../ui/section/services/ServiceContainer";
import AboutStyles from "./AboutStyles.module.css";

const serviceData = [
  {
    icon: HTML5Icon,
    title: "Front-end Development",
    description:
      "Responsive and intuitive user interfaces built with modern technologies, focused on performance, accessibility, and user experience.",
  },
  {
    icon: NodeIcon,
    title: "Back-end Development",
    description:
      "Scalable backend systems and RESTful APIs designed with clean architecture, secure authentication, and maintainable code.",
  },
  {
    icon: DatabaseIcon,
    title: "Database Management",
    description:
      "Efficient database design, data modeling, and SQL optimization to ensure data integrity, performance, and scalability.",
  },
  {
    icon: DataEngineeringIcon,
    title: "Data Engineering",
    description:
      "Data pipelines and ETL processes to integrate, transform, and organize data into reliable solutions for analytics and business intelligence.",
  },
];
export const About = ({
  className = "",
  id = "",
}: {
  className?: string;
  id?: string;
}) => {
  const isMobile = useMediaQuery("(max-width: 1024px)");
  return (
    <SectionContainer
      id={id}
      className={`${className} justify-start! overflow-scroll!`}
    >
      <AboutMe />
      <SectionHeader>
        <SectionHeader.title title="My Services" />
      </SectionHeader>
      <SectionContent>
        <ServiceContainer className="grid lg:grid-cols-2 grid-rows-2 gap-8 lg:gap-6">
          {serviceData.map((service, index) => (
            <ServiceContainer.service
              className={!isMobile ? AboutStyles.line : ""}
              key={index}
            >
              <ServiceContainer.icon>
                <service.icon />
              </ServiceContainer.icon>
              <ServiceContainer.title title={service.title} />
              <ServiceContainer.description>
                {service.description}
              </ServiceContainer.description>
            </ServiceContainer.service>
          ))}
        </ServiceContainer>
      </SectionContent>
    </SectionContainer>
  );
};

const AboutMe = () => {
  return (
    <>
      <SectionHeader>
        <SectionHeader.title title="About Me" />
      </SectionHeader>
      <SectionContent>
        <h2>Hello! I am José Luis</h2>
        <p className="text-[rgba(240,240,240,0.40)] leading-7">
          Software & Data Engineer from Mexico City with 3 years of experience
          building scalable backend systems and developing user interfaces.
        </p>
      </SectionContent>
    </>
  );
};
