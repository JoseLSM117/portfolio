import SkillsStyles from "./SkillsStyles.module.css";

interface SkillsContainerProps {
  children: React.ReactNode;
  className?: string;
}

const SkillsContainer = ({
  children,
  className = "",
}: SkillsContainerProps) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${className}`}>
      {children}
    </div>
  );
};

const Skill = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`${SkillsStyles.card} flex flex-col gap-4 p-5 ${className}`}
    >
      {children}
    </div>
  );
};

const SkillIcon = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={`${SkillsStyles.icon} ${className}`}>{children}</div>;
};

const SkillTitle = ({ title, number }: { title: string; number?: string }) => {
  return (
    <h4 className="text-[15px] font-semibold text-white">
      {number && <span className="text-[#ffb400] mr-2">{number}.</span>}
      {title}
    </h4>
  );
};

const SkillDescription = ({ children }: { children: React.ReactNode }) => {
  return (
    <p className="text-[12px] text-[rgba(240,240,240,0.55)] leading-6">
      {children}
    </p>
  );
};

const SkillTechnologies = ({ technologies }: { technologies: string[] }) => {
  return (
    <div className="flex flex-wrap gap-2 mt-auto">
      {technologies.map((technology) => (
        <span key={technology} className={SkillsStyles.technology}>
          {technology}
        </span>
      ))}
    </div>
  );
};

// Compound Components
SkillsContainer.skill = Skill;
SkillsContainer.icon = SkillIcon;
SkillsContainer.title = SkillTitle;
SkillsContainer.description = SkillDescription;
SkillsContainer.technologies = SkillTechnologies;

export { SkillsContainer };
