import eventHiveImage from "@/app/assets/EventHive-Backend-project.webp";

// ======================================================
// BACKEND PROJECTS DATA (Shared)
// Used by: Homepage (limited to 4) & /projects page (all)
// ======================================================

export const backendProjects = [
  // Homepage & Projects Page - Project 1
  {
    number: "01",
    name: "EventHive Backend",
    category: "RESTful API Service",
    description:
      "A modular, scalable backend platform for managing community events, ticket reservations with seat-count inventory, and role-based event organization built with Node.js, Express, TypeScript, and PostgreSQL.",
    image: eventHiveImage,
    imageAlt: "eventHive Backend API Project",
    technologies: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "JWT Auth",
      "REST APIs",
    ],
    liveUrl: "https://eventhive-backend-alpha.vercel.app/",
    repositoryUrl: "https://github.com/foysal41/eventhive-backend.git",
    // Optional additional links with custom titles
    additionalLinks: [
      { label: "Technical Video", url: "https://youtube.com/watch?v=eventhive-backend-tech", icon: "video" },
      { label: "Architecture Blog", url: "https://dev.to/foysal/eventhive-architecture", icon: "file" },
      // { label: "Demo", url: "", icon: "monitor" },
    ],
    imageSide: "left",
  },

  // ADD MORE BACKEND PROJECTS HERE (will appear on both homepage (first 4) and projects page):
  // {
  //   number: "02",
  //   name: "Your Backend Project Name",
  //   category: "Backend Service Category",
  //   description: "Your backend project description...",
  //   image: YourBackendHero,
  //   imageAlt: "Your Backend Project",
  //   technologies: ["Node.js", "Express", "PostgreSQL"],
  //   liveUrl: "https://your-backend-link.com",
  //   repositoryUrl: "https://github.com/foysal41/your-backend-repo",
  //   additionalLinks: [
  //     { label: "Technical Video", url: "https://youtube.com/watch?v=your-tech-video", icon: "video" },
  //     { label: "Blog Post", url: "https://dev.to/you/your-blog-post", icon: "file" },
  //     { label: "Demo", url: "https://your-demo-link.com", icon: "monitor" },
  //   ],
  //   imageSide: "right",
  // },
];