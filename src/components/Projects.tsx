"use client";

import { projectsData, personalDetails } from "@/data/portfolioData";
import ProjectCard from "./ProjectCard";
import { Github } from "lucide-react";
import ThrownObject from "./ThrownObject";
import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-16">
      <ThrownObject direction="top-left">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
            Featured Engineering Work
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-gray-300 max-w-xl mx-auto">
            Production enterprise platforms and front-end builds engineered end to end.
          </p>
        </div>
      </ThrownObject>

      {/* Asymmetric 1 + 2 Bento Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-2">
        {projectsData.map((project, idx) => {
          const isFeatured = idx === 0;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
                delay: idx * 0.1,
              }}
              className={`h-full ${isFeatured ? "md:col-span-2" : ""}`}
            >
              <ProjectCard project={project} index={idx} featured={isFeatured} />
            </motion.div>
          );
        })}
      </div>

      <ThrownObject direction="right" delay={0.2}>
        <div className="text-center mt-12">
          <a
            href={personalDetails.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#bdb2ff]/45 dark:border-gray-700 hover:border-primary dark:hover:border-gray-500 text-xs sm:text-sm font-semibold text-slate-800 dark:text-gray-200 bg-white dark:bg-white/5 shadow-[0_4px_14px_-4px_rgba(112,100,230,0.12)] transition-colors"
          >
            <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Explore all open-source repositories on GitHub</span>
          </a>
        </div>
      </ThrownObject>
    </section>
  );
}
