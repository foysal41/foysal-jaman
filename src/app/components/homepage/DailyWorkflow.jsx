"use client";

import Image from "next/image";
import claudeIcon from "@/app/assets/claude-icon.png";
import cursorIcon from "@/app/assets/cursor-icon.png";
import openCodeIcon from "@/app/assets/open-code-icon.png";
import antigravityIcon from "@/app/assets/antigravity-icon.png";

const DailyWorkflow = () => {
  const tools = [
    {
      title: "Claude Code",
      subtitle: "Agentic coding in the terminal",
      image: claudeIcon,
    },
    {
      title: "Cursor",
      subtitle: "AI-powered code editor",
      image: cursorIcon,
    },
    {
      title: "OpenCode",
      subtitle: "Open-source terminal agent",
      image: openCodeIcon,
    },
    {
      title: "Antigravity",
      subtitle: "Google's agent-first IDE",
      image: antigravityIcon,
    },
  ];

  return (
    <section className="w-full bg-[#f7f7f9] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <p className="font-mono text-xs tracking-widest text-neutral-600 mb-5">
          IN MY DAILY WORKFLOW
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tools.map((tool) => (
            <div
              key={tool.title}
              className="bg-white rounded-xl border border-neutral-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-5 flex items-center gap-4 hover:border-neutral-300 transition-colors"
            >
              <div className="w-11 h-11 rounded-lg bg-neutral-50 border border-neutral-200/70 flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src={tool.image}
                  alt={tool.title}
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-neutral-900 leading-tight">
                  {tool.title}
                </h3>
                <p className="font-mono text-[12px] text-neutral-500 leading-snug mt-1">
                  {tool.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
};

export default DailyWorkflow;
