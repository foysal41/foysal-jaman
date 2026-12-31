"use client";

import DownloadFileButton from "@/app/components/ui/DownloadFileButton";
import SectionHeading from "@/app/components/ui/SectionHeading";

const resumeData = {
  name: "FOYSAL JAMAN",
  title: "Junior Full-Stack Developer",
  location: "Khulna, Bangladesh",
  phone: "+8801701035894",
  email: "mdfoysal.mf33@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/" },
    { label: "GitHub", url: "https://github.com/foysal41" },
    { label: "Codeforces", url: "https://codeforces.com/" },
    { label: "Portfolio", url: "/" },
  ],
  summary:
    "Junior Full Stack Developer specializing in React and Next.js (SSR, SSG, ISR, CSR, RSC). Proven expertise in UI performance, caching, debugging React state, and resolving bottlenecks to cut re-renders from 1,000+ down to 2. Combines modern frontend engineering with 3+ years of WordPress and WooCommerce experience to build scalable web apps.",
  skills: {
    Frontend: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "DaisyUI",
      "HTML5",
      "CSS3",
      "Shadcn",
    ],
    Backend: [
      "Node.js",
      "Bun",
      "Express.js",
      "zod",
      "REST APIs",
      "C",
      "C++",
      "OOP",
    ],
    Database: [
      "MongoDB",
      "PostgreSQL",
      "drizzle",
      "Prisma ORM",
      "Neon DB",
    ],
    "Auth & Tools": [
      "Better Auth",
      "JWT",
      "Git",
      "GitHub",
      "Vercel",
      "Supabase",
      "Netlify",
      "ImgBB API",
      "n8n",
    ],
    "AI Agent": ["Claude Code", "Cursor", "Cline"],
  },
  experience: [
    {
      title: "Digital Marketing & WordPress Support",
      company: "RishTech Global",
      period: "Jun 2025 – Aug 2026",
      bullets: [
        "Develop and support WordPress/Elementor websites while handling SEO, social media, lead generation, and client requirements.",
      ],
    },
    {
      title: "Junior Full Stack Developer",
      company: "CodeProphet",
      period: "Jun 2022 – May 2023",
      bullets: [
        "Built e-commerce apps with Next.js, React, TypeScript, Supabase, Node.js, Express.js, and MongoDB.",
        "Implemented authentication, REST APIs, role-based dashboards, responsive UI, and deployment.",
      ],
    },
  ],
  projects: [
    {
      name: "Shopora (TEAM PROJECT)",
      tag: "AI-Powered Multi-Vendor E-commerce Platform",
      status: "Live",
      bullets: [
        "Users can search and discover products using keywords and availability filters.",
        "Customers can manage their wishlist, cart, checkout, orders, and personalized shopping experience.",
        "Led the team in designing the architecture, UI/UX, and end-to-end development of Shopora.",
        "Added AI product content generation, recommendations, visual search, and lead generation tools.",
      ],
    },
    {
      name: "NextSkill",
      tag: "Learning Management System",
      status: "Live",
      bullets: [
        "Users can discover courses through keyword search, category filtering, sorting, and course browsing features.",
        "Developed course creation, management, search, filtering, sorting, and enrollment workflows.",
        "Logged-in students can discover current job opportunities aligned with their skills and career goals.",
      ],
    },
    {
      name: "Doc Appoint",
      tag: "Doctor Appointment Platform",
      status: "Live",
      bullets: [
        "Users can search doctors by name or specialty and view dynamic doctor profiles and details.",
        "Users can securely book, manage, and delete appointments through an authenticated dashboard.",
        "Integrated Google authentication, JWT-protected routes, and REST APIs for secure bookings.",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Business Administration (BBA) Management",
      school: "National University",
      period: "Completed, March 2023",
    },
  ],
  extracurricular:
    "Scrum & Project Leadership daily Scrum, managed tasks, and generated project/business ideas. Continuous learner with a strong interest in AI tools, automation, and modern web technologies",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-white ">
      {/* Hero / Header Section */}
      <header className="border-b border-neutral-200 bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-purple-600 uppercase tracking-wide">
                Resume / CV
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl">
                {resumeData.name}
              </h1>
              <p className="mt-2 text-lg text-neutral-600">{resumeData.title}</p>
            </div>

            <DownloadFileButton
              title="Download PDF"
              url="https://drive.google.com/file/d/17lcAP1ND41ljPSinyz2lnTSBpVfoXsPa/view?usp=sharing"
            />
          </div>

          {/* Contact Info */}
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-neutral-600">
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {resumeData.location}
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {resumeData.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {resumeData.email}
            </span>
          </div>

          {/* Social Links */}
          <div className="mt-6 flex flex-wrap gap-3">
            {resumeData.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-white hover:text-neutral-900"
              >
                {link.label}
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-1">
        <div className="space-y-12">
          {/* Professional Summary */}
          <section id="summary" aria-labelledby="summary-heading">
            <SectionHeading title="Professional Summary" />
            <p className="mt-4 text-base leading-7 text-neutral-700">{resumeData.summary}</p>
          </section>

          {/* Technical Skills */}
          <section id="skills" aria-labelledby="skills-heading">
            <SectionHeading title="Technical Skills" />
            <div className="mt-6 space-y-6">
              {Object.entries(resumeData.skills).map(([category, items]) => (
                <div key={category}>
                  <h3 className="text-xs font-bold tracking-wide text-neutral-800 uppercase mb-3">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-sm text-neutral-800 shadow-sm transition-colors hover:border-neutral-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section id="experience" aria-labelledby="experience-heading">
            <SectionHeading title="Professional Experience" />
            <div className="mt-6 space-y-8">
              {resumeData.experience.map((job, index) => (
                <article
                  key={job.title + job.company}
                  className={`relative pl-8 pb-8 ${index !== resumeData.experience.length - 1 ? "border-l border-neutral-200" : ""}`}
                >
                  <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-purple-600 border-4 border-white shadow-sm" />
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900">{job.title}</h3>
                      <p className="text-neutral-600">{job.company}</p>
                    </div>
                    <span className="whitespace-nowrap text-sm text-neutral-500">{job.period}</span>
                  </div>
                  <ul className="mt-4 space-y-2 pl-4">
                    {job.bullets.map((bullet, i) => (
                      <li key={i} className="relative text-neutral-700 leading-6 before:absolute before:left-[-12px] before:top-[8px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-neutral-400">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section id="projects" aria-labelledby="projects-heading">
            <SectionHeading title="Selected Projects" />
            <div className="mt-6 space-y-6">
              {resumeData.projects.map((project) => (
                <article
                  key={project.name}
                  className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6 transition-shadow hover:shadow-md"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900">{project.name}</h3>
                      <p className="text-sm text-neutral-600">{project.tag}</p>
                    </div>
                    <span className="whitespace-nowrap rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                      {project.status}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 pl-4">
                    {project.bullets.map((bullet, i) => (
                      <li key={i} className="relative text-neutral-700 leading-6 before:absolute before:left-[-12px] before:top-[8px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-neutral-400">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Education */}
          <section id="education" aria-labelledby="education-heading">
            <SectionHeading title="Education" />
            <div className="mt-6 space-y-4">
              {resumeData.education.map((edu) => (
                <article
                  key={edu.degree}
                  className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6"
                >
                  <h3 className="font-semibold text-neutral-900">{edu.degree}</h3>
                  <p className="mt-1 text-neutral-600">{edu.school}</p>
                  <p className="mt-1 text-sm text-neutral-500">{edu.period}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Extracurricular Activities */}
          <section id="extracurricular" aria-labelledby="extracurricular-heading">
            <SectionHeading title="Extra-Curricular Activities" />
            <p className="mt-4 text-base leading-7 text-neutral-700">{resumeData.extracurricular}</p>
          </section>
        </div>
      </main>

    </div>
  );
}