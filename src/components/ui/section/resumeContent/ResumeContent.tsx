import ResumeContentStyles from "./ResumeContent.module.css";
const ResumeContent = ({
  className = "",
  children,
}: {
  className?: String;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={`flex lg:flex-row flex-col gap-4 lg:items-start items-center ${className}`}
    >
      {children}
    </div>
  );
};

const ResumeSection = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`flex flex-col gap-3 flex-1 ${ResumeContentStyles.section} ${className}`}
    >
      {children}
    </div>
  );
};

const ResumeSectionHeader = ({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) => {
  return (
    <div className={`flex gap-3 ${ResumeContentStyles.header}`}>
      <>{children}</>
      <h2 className="text-white">{title}</h2>
    </div>
  );
};

ResumeContent.section = ResumeSection;
ResumeContent.sectionHeader = ResumeSectionHeader;
export { ResumeContent };
