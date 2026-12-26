import TimeStyles from "./Time.module.css";
export const Time = ({
  children,
  active = false,
}: {
  children: React.ReactNode;
  active?: boolean;
}) => {
  return (
    <span className={`${TimeStyles.time} ${active ? TimeStyles.active : ""}`}>
      {children}
    </span>
  );
};
