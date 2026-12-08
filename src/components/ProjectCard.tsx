"use client";

import React from "react";
import { ProjectItem } from "@/data/portfolioData";
import { Github, ArrowUpRight, FolderGit2 } from "lucide-react";

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative h-full rounded-2xl p-[1.5px] transition-transform duration-300 ease-out hover:-translate-y-1.5">
      {/* Resting border + Animated pastel rainbow border on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gray-200 dark:bg-white/10 transition-opacity duration-300 group-hover:opacity-0" />
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[length:200%_200%] animate-pastel-border"
        style={{
          backgroundImage:
            "linear-gradient(125deg, #bdb2ff, #9bf6ff, #ffc6ff, #ffd6a5, #bdb2ff)",
        }}
      />

      {/* Subtle refined pastel halo hugging the card (no harsh wide bleed) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 dark:group-hover:opacity-25 blur-lg transition-opacity duration-300 -z-10"
        style={{
          backgroundImage: "linear-gradient(125deg, #bdb2ff, #9bf6ff, #ffc6ff)",
        }}
      />

      <article className="relative flex flex-col justify-between h-full rounded-[15px] bg-white dark:bg-dark-card p-6 md:p-7 shadow-sm group-hover:shadow-lg transition-shadow duration-300">
        <div>
          {/* Top Header: Category & Action Links */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 min-w-0">
              <span className="p-2 rounded-lg bg-[#bdb2ff]/15 text-primary dark:text-[#bdb2ff] shrink-0 transition-transform duration-300 group-hover:scale-110">
                <FolderGit2 className="w-4 h-4" />
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300">
                {project.category}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code on GitHub`}
                  className="p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit live deployment for ${project.title}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap bg-primary/10 text-primary dark:text-[#bdb2ff] hover:bg-primary hover:text-white transition-all"
                >
                  <span>Live</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>
          </div>

          {/* Title & Role */}
          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-[#bdb2ff] transition-colors mb-1">
            {project.title}
          </h3>
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">
            {project.role}
          </p>

          {/* Summary */}
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
            {project.summary}
          </p>

          {/* Highlights */}
          <ul className="space-y-2 mb-6">
            {project.highlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-primary dark:bg-[#bdb2ff] mt-1.5 flex-shrink-0" />
                <span className="leading-snug">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Pills */}
        <div className="pt-4 border-t border-gray-100 dark:border-white/5">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-gray-50 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 text-gray-700 dark:text-gray-300 transition-colors group-hover:border-[#bdb2ff]/40"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
