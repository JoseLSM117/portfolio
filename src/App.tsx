import "./App.css";
import { ProfileCard } from "./components/sections/profile/ProfileCard";
import { SectionsCarrousel } from "./components/sections/sectionsCarrousel/SectionsCarrousel";
import { CursorFollower } from "./components/ui/cursorFollower/CursorFollower";
import { ProjectModal } from "./components/ui/projectModal/ProjectModal";
import { Sidebar } from "./components/ui/sidebar/Sidebar";
import { ProjectContextProvider } from "./context/ProjectContext";
import { AnimatedBackground } from "./layouts/animateBackground/AnimateBackground";
function App() {
  return (
    <>
      <AnimatedBackground count={42} />
      <ProjectContextProvider>
        <CursorFollower />
        <main className="w-full h-full ">
          <div className="w-[95%] 2xl:w-[70%] m-auto h-full flex flex-col lg:flex-row lg:items-center lg:justify-center z-index-100 px-4 md:p-10">
            <Sidebar />
            <ProfileCard />
            <SectionsCarrousel />
          </div>
        </main>
        <ProjectModal />
      </ProjectContextProvider>
    </>
  );
}

export default App;
