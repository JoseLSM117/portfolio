import { useMediaQuery } from "../../../hooks/useMediaQuery";
import { useNavigate } from "../../../hooks/useNavigate";
import { About } from "../about/About";
import { Contact } from "../contact/Contact";
import { Resume } from "../resume/Resume";
import { Works } from "../works/Works";
import CarrouselStyles from "./SectionsCarrousel.module.css";
export const SectionsCarrousel = () => {
  const { currentPath } = useNavigate();
  const isMobile = useMediaQuery("(max-width: 1024px)");
  return (
    <>
      {isMobile ? (
        <main className="bg-[#222222]">
          <div
            className={`h-full
          ${currentPath == "#about" || currentPath == "/" || currentPath == "" ? "transform-[translateY(0)] duration-1000" : ""}
          ${currentPath == "#resume" ? "transform-[translateY(0)] duration-1000" : ""}
          ${currentPath == "#projects" ? "transform-[translateY(0)] duration-1000" : ""}
          ${currentPath == "#contact" ? "transform-[translateY(0)] duration-1000" : ""}
          `}
          >
            <About
              id="about"
              className={`${CarrouselStyles.sections} ${CarrouselStyles.sectionAbout}`}
            />
            <Resume
              id="resume"
              className={`${CarrouselStyles.sections} ${CarrouselStyles.sectionResume}`}
            />
            <Works
              id="projects"
              className={`${CarrouselStyles.sections} ${CarrouselStyles.sectionWorks}`}
            />
            <Contact
              id="contact"
              className={`${CarrouselStyles.sections} ${CarrouselStyles.sectionContact}`}
            />
          </div>
        </main>
      ) : (
        <main className="flex-3 h-162.5 justify-center relative">
          <div
            className={`h-full
          ${currentPath == "#about" || currentPath == "/" || currentPath == "" ? "transform-[translateY(0)] duration-1000" : ""}
          ${currentPath == "#resume" ? "transform-[translateY(-100%)] duration-1000" : ""}
          ${currentPath == "#projects" ? "transform-[translateY(-200%)] duration-1000" : ""}
          ${currentPath == "#contact" ? "transform-[translateY(-300%)] duration-1000" : ""}
          `}
          >
            <About
              className={`${CarrouselStyles.sections} ${CarrouselStyles.sectionAbout} ${currentPath == "#about" || currentPath == "/" || currentPath == "" ? CarrouselStyles.show : CarrouselStyles.hidden}`}
            />
            <Resume
              className={`${CarrouselStyles.sections} ${CarrouselStyles.sectionResume} ${currentPath == "#resume" ? CarrouselStyles.show : CarrouselStyles.hidden}`}
            />
            <Works
              className={`${CarrouselStyles.sections} ${CarrouselStyles.sectionWorks} ${currentPath == "#projects" ? CarrouselStyles.show : CarrouselStyles.hidden}`}
            />
            <Contact
              className={`${CarrouselStyles.sections} ${CarrouselStyles.sectionContact} ${currentPath == "#contact" ? CarrouselStyles.show : CarrouselStyles.hidden}`}
            />
          </div>
        </main>
      )}
    </>
  );
};
