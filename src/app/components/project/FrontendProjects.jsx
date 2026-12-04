"use client";

import Image from "next/image";
import Link from "next/link";
import { Link2Icon, VideoIcon, FileTextIcon, MonitorIcon } from "lucide-react";
import { FaGithubAlt } from "react-icons/fa6";

import { frontendProjects } from "@/data/frontendProjects";

// ======================================================
// FRONTEND PROJECTS COMPONENT (Dedicated Projects Page)
// Transforms shared data to match this page's format
// ======================================================

const iconMap = {
  video: VideoIcon,
  file: FileTextIcon,
  monitor: MonitorIcon,
};

const FrontendProjects = () => {
  // Transform shared data format to this page's format
  const projects = frontendProjects.map((project, index) => ({
    id: index + 1,
    title: project.name,
    image: project.image,
    imageAlt: project.imageAlt,
    description: project.description,
    liveLink: project.liveUrl,
    githubServer: project.repositoryUrl?.includes("server") ? project.repositoryUrl : null,
    githubClient: project.repositoryUrl?.includes("client") || !project.repositoryUrl?.includes("server")
      ? project.repositoryUrl
      : null,
    // Optional additional links with custom labels
    additionalLinks: project.additionalLinks || [],
  }));

  return (
    <div className="space-y-6">
      {projects.map((project) => (
        <div
          key={project.id}
          className="rounded-2xl border border-white/30 bg-white/20 p-4 shadow-lg backdrop-blur-md sm:p-6 md:p-8"
        >
          <div className="flex w-full flex-col items-center gap-8 md:flex-row md:items-center">
            {/* PROJECT IMAGE */}
            <div className="w-full shrink-0 md:w-1/2">
              <Image
                src={project.image}
                height={1080}
                width={1080}
                alt={project.imageAlt}
                className="mx-auto h-auto w-full max-w-150 rounded-md object-cover"
              />
            </div>

            {/* PROJECT CONTENT */}
            <div className="w-full min-w-0 space-y-4 md:w-1/2">
              {/* PROJECT TITLE */}
              <h2 className="text-2xl font-semibold md:text-3xl">
                {project.title}
              </h2>

              {/* PROJECT DESCRIPTION */}
              <p className="text-base leading-7 text-gray-700 md:text-[18px]">
                {project.description}
              </p>

              {/* PROJECT LINKS */}
              <div className="space-y-3 pt-2">
                {/* LIVE LINK */}
                <div className="flex min-w-0 items-start gap-2">
                  <Link2Icon className="mt-1 h-5 w-5 shrink-0" />

                  <span className="shrink-0 font-medium">Live Link:</span>

                  <Link
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 break-all text-purple-600 hover:underline"
                  >
                    {project.liveLink}
                  </Link>
                </div>

                {/* GITHUB SERVER */}
                {project.githubServer && (
                  <div className="flex min-w-0 items-start gap-2">
                    <FaGithubAlt className="mt-1 h-5 w-5 shrink-0" />

                    <span className="shrink-0 font-medium">
                      Github Server:
                    </span>

                    <Link
                      href={project.githubServer}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-0 break-all text-purple-600 hover:underline"
                    >
                      {project.githubServer}
                    </Link>
                  </div>
                )}

                {/* GITHUB CLIENT */}
                {project.githubClient && (
                  <div className="flex min-w-0 items-start gap-2">
                    <FaGithubAlt className="mt-1 h-5 w-5 shrink-0" />

                    <span className="shrink-0 font-medium">Github Client:</span>

                    <Link
                      href={project.githubClient}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-0 break-all text-purple-600 hover:underline"
                    >
                      {project.githubClient}
                    </Link>
                  </div>
                )}

                {/* ADDITIONAL LINKS - Dynamic from data */}
                {project.additionalLinks.map((link, linkIndex) => {
                  const IconComponent = iconMap[link.icon] || Link2Icon;
                  return (
                    link.url && (
                      <div key={linkIndex} className="flex min-w-0 items-start gap-2">
                        <IconComponent className="mt-1 h-5 w-5 shrink-0 text-neutral-900" />

                        <span className="shrink-0 font-medium">{link.label}:</span>

                        <Link
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-w-0 break-all text-neutral-900 hover:underline"
                        >
                          {link.url}
                        </Link>
                      </div>
                    )
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FrontendProjects;