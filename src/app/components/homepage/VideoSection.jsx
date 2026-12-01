"use client";

import { Play, ExternalLink } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Image from "next/image";

const videos = [
  {
    title: "Video Title 1",
    description: "Short description of what this video covers",
    thumbnail: "https://img.youtube.com/vi/4G69a4EK-n8/maxresdefault.jpg",
    link: "https://youtu.be/4G69a4EK-n8",
  },
  {
    title: "Video Title 2",
    description: "Short description of what this video covers",
    thumbnail: "https://img.youtube.com/vi/VIDEO_ID_2/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=VIDEO_ID_2",
  },
  {
    title: "Video Title 3",
    description: "Short description of what this video covers",
    thumbnail: "https://img.youtube.com/vi/VIDEO_ID_3/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=VIDEO_ID_3",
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
            href="https://www.youtube.com/@yourchannel"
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