import SectionStyles from "./SectionStyles.module.css";
const SectionHeader = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={`${SectionStyles.header} ${className}`}>
      <div className={SectionStyles.headerContent}>{children}</div>
    </div>
  );
};

const SectionHeaderTitle = ({ title }: { title: string }) => {
  return (
    <p className="text-lg text-white">
      <span>{title[0]}</span>
      {title.slice(1)}
    </p>
  );
};

SectionHeader.title = SectionHeaderTitle;

export { SectionHeader };
