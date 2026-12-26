import ServiceStyles from "./ServiceStyles.module.css";
const ServiceContainer = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={className}>{children}</div>;
};

const Service = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`flex flex-col gap-2 items-center lg:items-start text-center lg:text-start ${className}`}
    >
      {children}
    </div>
  );
};

const ServiceIcon = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={`${ServiceStyles.icon} ${className}`}>{children}</div>;
};

const ServiceTitle = ({ title }: { title?: string }) => {
  return <h4 className="text-[14px] text-white">{title}</h4>;
};

const ServiceDescription = ({ children }: { children: React.ReactNode }) => {
  return (
    <p className="text-[12px] text-[rgba(240,240,240,0.5)] leading-6">
      {children}
    </p>
  );
};

ServiceContainer.service = Service;
ServiceContainer.icon = ServiceIcon;
ServiceContainer.title = ServiceTitle;
ServiceContainer.description = ServiceDescription;

export { ServiceContainer };
