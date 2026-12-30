"use client";

import { Play, ExternalLink } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Image from "next/image";

const videos = [
  {
    title: "Explain Race Condition (System Design)",
    description: "In the AI era, writing code is fast but designing systems that survive real-world concurrency is what separates working demos from production-ready backends.",
    thumbnail: "https://img.youtube.com/vi/2SOtlpu20hU/maxresdefault.jpg",
    link: "https://youtu.be/2SOtlpu20hU",
  },
  {
    title: "Clean Backend System Design",
    description: "In the AI era, generating code is fast but keeping a growing backend clean, readable, and easy to debug requires solid modular architecture.",
    thumbnail: "https://img.youtube.com/vi/z_aabs_P9KI/hqdefault.jpg",
    link: "https://youtu.be/z_aabs_P9KI",
  },
  {
    title: "How My JWT Authentication Actually Works",
    description: "In this video, I walk through how my JWT authentication workflow is actually structured and how different files and folders connect in practice from environment configuration",
    thumbnail: "https://img.youtube.com/vi/PjFkZ1J8ad4/hqdefault.jpg",
    link: "https://youtu.be/PjFkZ1J8ad4",
  },
  {
    title: "SQL Fundamentals for Backend Developers",
    description: "Even with modern AI coding tools, strong backend engineering still comes down to understanding how data is stored, filtered, and shaped at the database level.",
    thumbnail: "https://img.youtube.com/vi/ts0pGs3wltE/hqdefault.jpg",
    link: "https://youtu.be/ts0pGs3wltE",
  },
  {
    title: "Why Developers Must Audit AI Code:",
    description: "In this video, we walk through a createEvent endpoint where AI checked fields like title, date, location, and total_seats, while leaving out required fields.",
    thumbnail: "https://img.youtube.com/vi/fJzRtQS-UW8/hqdefault.jpg",
    link: "https://youtu.be/fJzRtQS-UW8",
  },
  
];

export default function VideoSection() {
  return (
    <section id="videos" className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Video Tutorials" />

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <article key={video.link} className="group relative rounded-xl overflow-hidden border border-neutral-200 bg-white transition-shadow hover:shadow-lg">
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                    <a
                      href={video.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm text-neutral-900 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-white"
                      aria-label={`Watch ${video.title} on YouTube`}
                    >
                      <Play size={24} className="ml-1" />
                    </a>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-semibold text-neutral-900 line-clamp-1">{video.title}</h3>
                  <p className="text-sm text-neutral-600 line-clamp-2">{video.description}</p>
                  <a
                    href={video.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-600 hover:text-purple-700 transition-colors"
                  >
                    Watch on YouTube
                    <ExternalLink size={14} />
                  </a>
                </div>
              </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.youtube.com/channel/UCNdkX3ifVosVSPVPojibsSA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-800 transition-all duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
          >
            View all videos on YouTube
            <ExternalLink size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}