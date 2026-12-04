
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
 ArrowDownRight,
  ArrowUpRight,
  GitBranch,
  VideoIcon,
  FileTextIcon,
  MonitorIcon,
} from "lucide-react";

import { frontendProjects } from "@/data/frontendProjects";
import { backendProjects } from "@/data/backendProjects";
import SectionHeading from "../ui/SectionHeading";

const iconMap = {
  video: VideoIcon,
  file: FileTextIcon,
  monitor: MonitorIcon,
};

function ProjectItem({ project, index }) {
  const itemRef = useRef(null);
  const imageOnRight = project.imageSide === "right";

  useEffect(() => {
    const element = itemRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("project-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={itemRef}
      className="project-reveal grid grid-cols-1 items-center gap-4 py-4 md:grid-cols-12 md:gap-6 md:py-6 lg:gap-8"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Project image */}
      <div
        className={`md:col-span-7 ${
          imageOnRight ? "md:order-2" : "md:order-1"
        }`}
      >
        <Link
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.name}`}
          className="group relative block overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />

            <div className="absolute inset-0 bg-neutral-900/0 transition-colors duration-300 group-hover:bg-neutral-900/5" />

            <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/90 text-neutral-900 opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 translate-y-2">
              <ArrowUpRight size={19} />
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-neutral-200 bg-white px-4 py-3">
            <span className=" text-md tracking-wide text-neutral-500">
              {project.name.toLowerCase().replaceAll(" ", "")}.com
            </span>
            <ArrowUpRight
              size={15}
              className="text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </div>
        </Link>
      </div>

      {/* Project details */}
      <div
        className={`md:col-span-5 ${
          imageOnRight ? "md:order-1" : "md:order-2"
        }`}
      >
        <div className="flex items-center gap-4">
          <span className=" text-md text-purple-500">
            /{project.number}
          </span>

         

          <span className="text-md text-neutral-500">
            {project.category}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
          {project.name}
        </h3>

        <p className="mt-4 max-w-lg text-md md:text-lg leading-7 text-neutral-600 sm:text-base">
          {project.description}
        </p>

        {/* Technology list */}
        <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="border-b border-neutral-200 pb-1  text-sm text-neutral-700"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-purple-500 transition-colors hover:text-amber-900"
          >
            Live preview
            <ArrowUpRight size={16} />
          </Link>

          <Link
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
          >
            <GitBranch size={15} />
            Repository
          </Link>
        </div>

        {/* Additional Links - Dynamic from data */}
        {project.additionalLinks && project.additionalLinks.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
            {project.additionalLinks.map((link, linkIndex) => {
              const IconComponent = iconMap[link.icon] || ArrowUpRight;
              return (
                link.url && (
                  <Link
                    key={linkIndex}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-neutral-600 transition-colors hover:text-neutral-900"
                  >
                    <IconComponent size={14} className="text-neutral-900" />
                    {link.label}
                  </Link>
                )
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState("frontend");

  // Select projects based on active tab
  const displayProjects = activeTab === "frontend" ? frontendProjects : backendProjects;

  return (
    <section
      id="projects"
      className="w-full overflow-hidden bg-[#f7f7f9] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-12"
    >
      <style jsx global>{`
        .project-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 700ms ease,
            transform 700ms cubic-bezier(0.2, 0.65, 0.3, 1);
        }

        .project-reveal.project-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .project-reveal,
          .project-reveal.project-visible {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl">
        <SectionHeading title={"Selected work"}></SectionHeading>

        <div className="">
          <h2 className=" text-2xl md:text-4xl"> Featured Projects </h2>
        </div>

        {/* TAB NAVIGATION - Below the title */}
        <div className="mb-10 flex justify-start">
          <div className="flex items-center gap-1 rounded-full bg-neutral-100 p-1">
            <button
              onClick={() => setActiveTab("frontend")}
              className={`px-6 py-2 text-sm font-medium rounded-full transition-colors ${
                activeTab === "frontend"
                  ? "bg-white text-neutral-900 shadow-md"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
              aria-current={activeTab === "frontend" ? "page" : undefined}
            >
              Front-end
            </button>
            <button
              onClick={() => setActiveTab("backend")}
              className={`px-6 py-2 text-sm font-medium rounded-full transition-colors ${
                activeTab === "backend"
                  ? "bg-white text-neutral-900 shadow-md"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
              aria-current={activeTab === "backend" ? "page" : undefined}
            >
              Back-end
            </button>
          </div>
        </div>

        {/* Alternating project showcase - Limited to 4 projects on homepage */}
        <div className=" ">
          {displayProjects.slice(0, 4).map((project, index) => (
            <ProjectItem
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* More projects */}
        <div className=" flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 rounded-full border border-neutral-300 px-5 py-3 text-sm font-medium text-neutral-800 transition-all duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
          >
            Explore all projects
            <ArrowDownRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
