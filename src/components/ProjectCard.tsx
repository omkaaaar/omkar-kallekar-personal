"use client";

import React from "react";
import { ProjectItem } from "@/data/portfolioData";
import { Github, ArrowUpRight, FolderGit2 } from "lucide-react";

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
  featured?: boolean;
}

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <div className="group relative h-full rounded-2xl p-[1.5px] transition-transform duration-300 ease-out [@media(hover:hover)]:hover:-translate-y-1.5 active:scale-[0.99]">
      {/* Resting border + Animated pastel rainbow border on hover */}
      <div className="absolute inset-0 rounded-2xl bg-[#bdb2ff]/40 dark:bg-white/10 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-0" />
      <div
        className="absolute inset-0 rounded-2xl opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity duration-300 bg-[length:200%_200%] animate-pastel-border"
        style={{
          backgroundImage:
            "linear-gradient(125deg, #8b7ef0, #5ce1e6, #f497da, #f9b872, #8b7ef0)",
        }}
      />

      {/* Subtle refined pastel halo hugging the card (no harsh wide bleed) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 [@media(hover:hover)]:group-hover:opacity-25 blur-lg transition-opacity duration-300 -z-10"
        style={{
          backgroundImage: "linear-gradient(125deg, #bdb2ff, #9bf6ff, #ffc6ff)",
        }}
      />

      <article className="relative flex flex-col justify-between h-full rounded-[15px] bg-white dark:bg-dark-card p-6 md:p-7 shadow-[0_10px_30px_-10px_rgba(112,100,230,0.10)] [@media(hover:hover)]:group-hover:shadow-[0_18px_40px_-14px_rgba(112,100,230,0.22)] transition-shadow duration-300">
        {featured ? (
          /* Asymmetric 2-Column Showcase for Featured Lead Project */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
            <div className="md:col-span-7 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="p-2 rounded-lg bg-[#bdb2ff]/15 text-primary dark:text-[#bdb2ff] shrink-0 transition-transform duration-300 group-hover:scale-110">
                      <FolderGit2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap bg-[#f8f7ff] dark:bg-white/10 border border-[#bdb2ff]/35 dark:border-white/10 text-slate-700 dark:text-gray-300">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 md:hidden">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code on GitHub`}
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center p-1.5 rounded-lg text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-[#f8f7ff] dark:hover:bg-white/10 transition-colors"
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
                        className="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap bg-primary/10 text-primary dark:text-[#bdb2ff] hover:bg-primary hover:text-white transition-all"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-[#bdb2ff] transition-colors mb-1">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-3">
                  {project.role}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5 max-w-[65ch]">
                  {project.description || project.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/75 dark:border-white/5">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-[#f8f7ff] dark:bg-white/5 border border-[#bdb2ff]/30 dark:border-white/10 text-slate-700 dark:text-gray-300 transition-colors group-hover:border-[#7064e6]/50 dark:group-hover:border-[#bdb2ff]/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col justify-between h-full md:pl-6 md:border-l border-slate-200/80 dark:border-white/10">
              <div>
                <div className="hidden md:flex items-center justify-end gap-1.5 mb-5">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="min-w-[34px] min-h-[34px] flex items-center justify-center p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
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
                      className="inline-flex items-center justify-center gap-1 min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap bg-primary/10 text-primary dark:text-[#bdb2ff] hover:bg-primary hover:text-white transition-all"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <p className="text-[11px] font-mono uppercase tracking-wider text-primary dark:text-[#bdb2ff] font-semibold mb-3">
                  Key Contributions
                </p>
                <ul className="space-y-3">
                  {project.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary dark:bg-[#bdb2ff] mt-2 flex-shrink-0" />
                      <span className="leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          /* Standard Card Layout */
          <>
            <div>
              {/* Top Header: Category & Action Links */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="p-2 rounded-lg bg-[#bdb2ff]/15 text-primary dark:text-[#bdb2ff] shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <FolderGit2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap bg-[#f8f7ff] dark:bg-white/10 border border-[#bdb2ff]/35 dark:border-white/10 text-slate-700 dark:text-gray-300">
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
                      className="min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center p-1.5 rounded-lg text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-[#f8f7ff] dark:hover:bg-white/10 transition-colors"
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
                      className="inline-flex items-center justify-center gap-1 min-h-[40px] sm:min-h-[30px] px-3 sm:px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap bg-primary/10 text-primary dark:text-[#bdb2ff] hover:bg-primary hover:text-white transition-all"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Title & Role */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-[#bdb2ff] transition-colors mb-1">
                {project.title}
              </h3>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-3">
                {project.role}
              </p>

              {/* Summary */}
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5 max-w-[65ch]">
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
            <div className="pt-4 border-t border-slate-200/75 dark:border-white/5">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-[#f8f7ff] dark:bg-white/5 border border-[#bdb2ff]/30 dark:border-white/10 text-slate-700 dark:text-gray-300 transition-colors group-hover:border-[#7064e6]/50 dark:group-hover:border-[#bdb2ff]/40"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </article>
    </div>
  );
}
