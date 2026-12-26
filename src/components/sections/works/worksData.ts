import type { ProjectData } from "../../../context/ProjectContext";

export const projectsData: ProjectData[] = [
  {
    id: 1,
    title: "Appointix",
    category: "Web Application",
    type: "Personal Project",
    status: "development",
    description:
      "A barber appointment and business management platform built using a **layered architecture** to ensure maintainability, scalability, and separation of concerns. It centralizes branch, service, staff, availability, and reservation management while providing **BI dashboards with interactive charts and KPIs** that help business owners monitor performance, identify improvement opportunities, and make data-driven decisions.",
    thumbnail: "/projects/appointix_1.png",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Docker",
    ],
    media: [
      {
        type: "image",
        src: "/projects/appointix_2.png",
      },
      {
        type: "image",
        src: "/projects/appointix_1.png",
      },
      {
        type: "image",
        src: "/projects/appointix_3.png",
      },
    ],
  },
  {
    id: 2,
    title: "Arkitex",
    category: "Web Application",
    type: "Collaboration",
    status: "completed",
    description:
      "A construction and renovation job platform that connects skilled workers with employers looking for professionals to complete their projects. Includes user authentication and job opportunity management.",
    thumbnail: "/projects/arkitex_1.png",
    technologies: ["React", "Firebase"],
    media: [
      {
        type: "video",
        src: "/projects/Arkitex.mp4",
        poster: "/projects/arkitex_2.png",
      },
    ],
    githubUrl: "https://github.com/UrielMeneses849/Arkitex",
  },
  {
    id: 3,
    title: "TechStore",
    category: "E-commerce",
    type: "Personal Project",
    status: "completed",
    description:
      "A technology e-commerce platform built on a layered architecture, promoting separation of concerns, maintainability, and scalability. It features role-based access for customers, administrators, and employees, along with product and employee management, Stripe payment integration, and employee assignment for order fulfillment.",
    thumbnail: "/projects/techstore_1.png",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PrimeReact",
      "PostgreSQL",
      "Stripe",
      "JWT",
    ],
    media: [
      {
        type: "video",
        src: "/projects/techstore.mp4",
        poster: "/projects/techstore_2.png",
      },
    ],
    githubUrl: "https://github.com/JoseLuis117/TechStoreFront",
  },
];
