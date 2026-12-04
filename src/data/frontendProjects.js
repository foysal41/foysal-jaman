import shoporaImage from "@/app/assets/shopora-hero.png";
import nextSkillHero from "@/app/assets/nextSkillHero.png";
import KeenKeeperHero from "@/app/assets/mini-crm-feature-image.jpg";
import skillSphereHero from "@/app/assets/skill-sphere-project.png";
import docAppointMentHero from "@/app/assets/docAppointMent-project.png";
import digiToolsHero from "@/app/assets/digiTools-project.png";

// ======================================================
// FRONTEND PROJECTS DATA (Shared)
// Used by: Homepage (limited to 4) & /projects page (all)
// ======================================================

export const frontendProjects = [
  // Homepage & Projects Page - Project 1
  {
    number: "01",
    name: "Shopora",
    category: "AI-powered e-commerce platform",
    description:
      "A modern multi-vendor shopping platform featuring product discovery, inventory management, checkout workflows, and AI-powered shopping assistance.",
    image: shoporaImage,
    imageAlt: "Shopora e-commerce platform interface",
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "AI Integration",
    ],
    liveUrl: "https://shopora-ashen.vercel.app/",
    repositoryUrl: "https://github.com/foysal41/Shopora-client/",
    // Optional additional links with custom titles
    additionalLinks: [
      { label: "Technical Video", url: "https://youtube.com/watch?v=shopora-tech", icon: "video" },
      { label: "Case Study", url: "https://dev.to/foysal/shopora-case-study", icon: "file" },
      { label: "Live Demo", url: "https://shopora-demo.vercel.app/", icon: "monitor" },
    ],
    imageSide: "left",
  },

  // Homepage & Projects Page - Project 2
  {
    number: "02",
    name: "SkillSphere",
    category: "Online learning platform",
    description:
      "An interactive learning platform with authentication, course browsing, protected lessons, profile management, and dynamic course discovery.",
    image: skillSphereHero,
    imageAlt: "SkillSphere online learning platform",
    technologies: [
      "Next.js",
      "React",
      "MongoDB",
      "Better Auth",
      "Tailwind CSS",
    ],
    liveUrl: "https://b13-a8-skill-sphere-theta.vercel.app/",
    repositoryUrl:
      "https://github.com/foysal41/B13-A8-Skill-Sphere",
    // Optional additional links with custom titles
    additionalLinks: [
      { label: "Technical Video", url: "https://youtube.com/watch?v=skillsphere-tech", icon: "video" },
      // { label: "Blog Post", url: "", icon: "file" },
      // { label: "Demo", url: "", icon: "monitor" },
    ],
    imageSide: "right",
  },

  // Homepage & Projects Page - Project 3
  {
    number: "03",
    name: "Doc Appoint",
    category: "Healthcare appointment platform",
    description:
      "A full-stack healthcare application for discovering doctors, viewing specialties, booking appointments, and managing personalized bookings.",
    image: docAppointMentHero,
    imageAlt: "Doc Appoint doctor appointment booking platform",
    technologies: [
      "Next.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "REST APIs",
    ],
    liveUrl: "https://docappoint-murex.vercel.app/",
    repositoryUrl: "https://github.com/foysal41/docappoint",
    // Optional additional links with custom titles
    additionalLinks: [
      // { label: "Technical Video", url: "", icon: "video" },
      { label: "Architecture Blog", url: "https://medium.com/@foysal/docappoint-architecture", icon: "file" },
      // { label: "Demo", url: "", icon: "monitor" },
    ],
    imageSide: "left",
  },

  // Homepage & Projects Page - Project 4
  {
    number: "04",
    name: "DigiTools",
    category: "Digital productivity marketplace",
    description:
      "A responsive digital tools marketplace where users can explore productivity tools and interact with a streamlined shopping experience.",
    image: digiToolsHero,
    imageAlt: "DigiTools digital productivity marketplace",
    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "DaisyUI",
      "Vite",
    ],
    liveUrl:
      "https://b13-a6-digi-tools-platform-ten.vercel.app/",
    repositoryUrl:
      "https://github.com/foysal41/B13-A6-DigiTools-Platform",
    // Optional additional links with custom titles
    additionalLinks: [
      { label: "Technical Video", url: "https://youtube.com/watch?v=digitools-tech", icon: "video" },
      // { label: "Blog Post", url: "", icon: "file" },
      { label: "Demo Environment", url: "https://digitools-demo.vercel.app/", icon: "monitor" },
    ],
    imageSide: "right",
  },

  // Projects Page Only - Project 5
  {
    number: "05",
    name: "NextSkill",
    category: "Learning Management System",
    description:
      "NextSkill is a modern Learning Management System (LMS) built with Next.js, TypeScript, Express.js, MongoDB, and Better Auth. The platform provides a modern learning experience with a scalable full-stack architecture.",
    image: nextSkillHero,
    imageAlt: "NextSkill LMS",
    technologies: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Better Auth",
    ],
    liveUrl: "https://nextskill-three.vercel.app/",
    repositoryUrl:
      "https://github.com/foysal41/nextskill/",
    // Optional additional links with custom titles
    additionalLinks: [
      // { label: "Technical Video", url: "", icon: "video" },
      // { label: "Blog Post", url: "", icon: "file" },
      // { label: "Demo", url: "", icon: "monitor" },
    ],
    imageSide: "left",
  },

  // Projects Page Only - Project 6
  {
    number: "06",
    name: "KeenKeeper",
    category: "Mini CRM System",
    description:
      "A modern Mini Customer Relationship Management (CRM) System. The application role based authentication system and an intuitive dashboard.",
    image: KeenKeeperHero,
    imageAlt: "Keen Keeper Image",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "JWT",
      "REST APIs",
    ],
    liveUrl: "https://mini-crm-two-pied.vercel.app/",
    repositoryUrl:
      "https://github.com/foysal41/mini-crm",
    // Optional additional links with custom titles
    additionalLinks: [
      // { label: "Technical Video", url: "", icon: "video" },
      // { label: "Blog Post", url: "", icon: "file" },
      // { label: "Demo", url: "", icon: "monitor" },
    ],
    imageSide: "right",
  },
];