"use client";

import React, { useState } from "react";
import FrontendProjects from "@/app/components/project/FrontendProjects";
import BackendProjects from "@/app/components/project/BackendProjects";

// ======================================================
// PROJECTS PAGE COMPONENT
// ======================================================

const Projects = () => {
  const [activeTab, setActiveTab] = useState("frontend");

  return (
    <section className="mx-auto max-w-7xl px-4 py-25 sm:px-6 md:py-30 lg:px-8">
      {/* SECTION HEADER */}
      <div className="mb-10 space-y-3 text-center">
        <h1 className="text-4xl md:text-5xl">Projects I build_</h1>

        <p className="text-base text-gray-600 md:text-[18px]">
          I built projects with MERN Stack.
        </p>
      </div>

      {/* TAB NAVIGATION */}
      <div className="mb-10 flex justify-center">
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

      {/* PROJECT LIST - Conditionally render based on active tab */}
      {activeTab === "frontend" && <FrontendProjects />}
      {activeTab === "backend" && <BackendProjects />}
    </section>
  );
};

export default Projects;