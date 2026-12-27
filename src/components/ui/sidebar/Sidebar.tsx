import { CVIcon } from "../../../assets/icons/CVIcon";
import { PaperAirplaneIcon } from "../../../assets/icons/PaperAirplaneIcon";
import { PortfolioIcon } from "../../../assets/icons/PortfolioIcon";
import { UserIcon } from "../../../assets/icons/UserIcon";
import { useMediaQuery } from "../../../hooks/useMediaQuery";
import { useNavigate } from "../../../hooks/useNavigate";
import { Card } from "../card/Card";
import { Menu } from "../menu/Menu";
import SidebarStyles from "./SidebarStyles.module.css";
export const Sidebar = () => {
  const { currentPath } = useNavigate();
  const isMobile = useMediaQuery("(max-width: 1024px)");

  return (
    <Card className="lg:flex-1 top-0 left-0 w-full fixed lg:relative! h-auto lg:max-w-20 rounded-md lg:mr-2 z-101">
      <Menu>
        <Menu.item
          href="#about"
          className={`${!isMobile ? SidebarStyles.menuLineAfter : ""} ${currentPath == "/" || currentPath == "" || currentPath == "#about" ? SidebarStyles.menuItemSelected : ""}`}
        >
          <UserIcon />
          <p className="text-[12px] ">ABOUT</p>
        </Menu.item>
        <Menu.item
          href="#resume"
          className={`${!isMobile ? SidebarStyles.menuLineAfter : ""} ${currentPath == "#resume" ? SidebarStyles.menuItemSelected : ""}`}
        >
          <CVIcon />
          <p className="text-[12px]">RESUME</p>
        </Menu.item>
        <Menu.item
          href="#projects"
          className={`${!isMobile ? SidebarStyles.menuLineAfter : ""} ${currentPath == "#projects" ? SidebarStyles.menuItemSelected : ""}`}
        >
          <PortfolioIcon />
          <p className="text-[12px]">PROJECTS</p>
        </Menu.item>
        <Menu.item
          href="#contact"
          className={
            currentPath == "#contact" ? SidebarStyles.menuItemSelected : ""
          }
        >
          <PaperAirplaneIcon />
          <p className="text-[12px]">CONTACT</p>
        </Menu.item>
      </Menu>
    </Card>
  );
};
