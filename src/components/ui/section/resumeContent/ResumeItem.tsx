import ResumeItemStyles from "./ResumeItem.module.css";
import { ArrowSmall } from "../../../../assets/icons/ArrowSmall";
import { Button } from "../../button/Button";
import { Time } from "../../time/Time";

const ResumeItem = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`flex flex-col gap-4 ${ResumeItemStyles.line}  ${className}`}
    >
      {children}
    </div>
  );
};

const ResumeItemContent = ({
  children,
  className = "",
  active = false,
}: {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
}) => {
  return (
    <div
      className={`py-4 flex flex-col gap-3 px-2 ${ResumeItemStyles.circle} ${active ? ResumeItemStyles.active : ""} ${className}`}
    >
      {children}
    </div>
  );
};

const ResumeItemHeader = ({
  date,
  active = false,
}: {
  date: string;
  active?: boolean;
}) => {
  return <Time active={active}>{date}</Time>;
};

const ResumeItemTitle = ({
  position,
  company,
}: {
  position: string;
  company: string;
}) => {
  return (
    <div className="flex justify-between">
      <h4 className="text-md text-white">{position}</h4>
      <h5 className="mr-6">{company}</h5>
    </div>
  );
};

const ResumeItemDescription = ({ children }: { children: React.ReactNode }) => {
  return <p className="text-xs leading-relaxed">{children}</p>;
};

const ResumeItemAction = ({
  href,
  children = "Read More",
  target,
}: {
  href: string;
  children?: React.ReactNode;
  target?: string;
}) => {
  return (
    <Button
      animate="right"
      href={href}
      target={target}
      className="justify-start gap-3"
    >
      <div className="flex gap-1 items-center">
        <p>{children}</p>
        <ArrowSmall />
      </div>
    </Button>
  );
};

ResumeItem.content = ResumeItemContent;
ResumeItem.header = ResumeItemHeader;
ResumeItem.title = ResumeItemTitle;
ResumeItem.description = ResumeItemDescription;
ResumeItem.action = ResumeItemAction;

export { ResumeItem };
