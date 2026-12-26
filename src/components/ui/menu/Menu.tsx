import MenuStyles from "./MenuStyles.module.css";
const Menu = ({ children }: { children: React.ReactNode }) => {
  return <ul className={MenuStyles.menu}>{children}</ul>;
};

const MenuItem = ({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={`${MenuStyles.menuItem} ${className}`}>
      <a href={href}>{children}</a>
    </div>
  );
};

Menu.item = MenuItem;

export { Menu };
