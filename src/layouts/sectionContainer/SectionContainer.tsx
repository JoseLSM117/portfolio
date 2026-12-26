import { Card } from "../../components/ui/card/Card";

export const SectionContainer = ({
  children,
  className,
  id = "",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) => {
  return (
    <Card id={id} className={`flex-3 ${className}`}>
      {children}
    </Card>
  );
};
