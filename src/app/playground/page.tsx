"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { projectsData, ProjectItem } from "@/data/portfolioData";
import {
  Github,
  ArrowUpRight,
  FolderGit2,
  RotateCcw,
  Sparkles,
  Layers,
  Eye,
  ArrowLeft,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ============================================================================
 * Shared Card Inner Header & Stack Footer (keeps 1-line header consistency)
 * ==========================================================================*/
function CardHeader({ project }: { project: ProjectItem }) {
  return (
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
  );
}

function CardTechStack({ stack }: { stack: string[] }) {
  return (
    <div className="pt-4 border-t border-gray-100 dark:border-white/5">
      <div className="flex flex-wrap gap-1.5">
        {stack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-gray-50 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 text-gray-700 dark:text-gray-300 transition-colors group-hover:border-[#bdb2ff]/40"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * OPTION 1: Cursor Spotlight Glow + Subtle Lift (Linear / Vercel style)
 * ==========================================================================*/
function CardOption1Spotlight({ project }: { project: ProjectItem }) {
  const [coords, setCoords] = useState({ x: 0, y: 0, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      hovered: true,
    });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, hovered: false }))}
      className="group relative flex flex-col justify-between h-full rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-dark-card p-6 md:p-7 shadow-sm hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(112,100,230,0.22)] hover:border-primary/50 dark:hover:border-[#bdb2ff]/50 transition-all duration-300 ease-out overflow-hidden"
    >
      {/* Dynamic Cursor Radial Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: coords.hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(189, 178, 255, 0.16), rgba(155, 246, 255, 0.06) 45%, transparent 75%)`,
        }}
      />

      <div className="relative z-10">
        <CardHeader project={project} />
        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-[#bdb2ff] transition-colors mb-1">
          {project.title}
        </h3>
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">
          {project.role}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
          {project.summary}
        </p>
        <ul className="space-y-2 mb-6">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300">
              <span className="w-1.5 h-1.5 rounded-full bg-primary dark:bg-[#bdb2ff] mt-1.5 shrink-0" />
              <span className="leading-snug">{h}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10">
        <CardTechStack stack={project.stack} />
      </div>
    </article>
  );
}

/* ============================================================================
 * OPTION 2: Animated Pastel Gradient Border + Smooth Lift
 * ==========================================================================*/
function CardOption2PastelBorder({ project }: { project: ProjectItem }) {
  return (
    <div className="group relative h-full rounded-2xl p-[1.5px] transition-transform duration-300 ease-out hover:-translate-y-1.5">
      {/* Static base border + Hover animated rainbow gradient border */}
      <div className="absolute inset-0 rounded-2xl bg-gray-200 dark:bg-white/10 transition-opacity duration-300 group-hover:opacity-0" />
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[length:200%_200%] animate-pastel-border"
        style={{
          backgroundImage:
            "linear-gradient(125deg, #bdb2ff, #9bf6ff, #ffc6ff, #ffd6a5, #bdb2ff)",
        }}
      />

      {/* Soft outer glow behind card on hover */}
      <div
        className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-35 blur-xl transition-opacity duration-300 -z-10"
        style={{
          backgroundImage: "linear-gradient(125deg, #bdb2ff, #9bf6ff, #ffc6ff)",
        }}
      />

      <article className="relative flex flex-col justify-between h-full rounded-[15px] bg-white dark:bg-dark-card p-6 md:p-7">
        <div>
          <CardHeader project={project} />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-[#bdb2ff] transition-colors mb-1">
            {project.title}
          </h3>
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">
            {project.role}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
            {project.summary}
          </p>
          <ul className="space-y-2 mb-6">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-primary dark:bg-[#bdb2ff] mt-1.5 shrink-0" />
                <span className="leading-snug">{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <CardTechStack stack={project.stack} />
      </article>
    </div>
  );
}

/* ============================================================================
 * OPTION 3: Toned-Down Smooth 3.5deg Tilt + Glass Sheen Sweep
 * ==========================================================================*/
function CardOption3SmoothTilt({ project }: { project: ProjectItem }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sheenX: 50, sheenY: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7, // max ~3.5deg
      ry: (px - 0.5) * 7,
      sheenX: px * 100,
      sheenY: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, sheenX: 50, sheenY: 50, active: false });
  };

  return (
    <div className="h-full [perspective:1000px]">
      <article
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : "rotateX(0deg) rotateY(0deg) translateY(0px)",
          transition: tilt.active
            ? "transform 120ms ease-out, box-shadow 250ms ease, border-color 250ms ease"
            : "transform 450ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 350ms ease, border-color 350ms ease",
        }}
        className="group relative flex flex-col justify-between h-full rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-dark-card p-6 md:p-7 shadow-sm hover:shadow-xl hover:border-primary/45 dark:hover:border-[#bdb2ff]/45 overflow-hidden will-change-transform"
      >
        {/* Subtle Glass Sheen Highlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `linear-gradient(115deg, transparent 25%, rgba(255,255,255,0.08) 48%, rgba(189,178,255,0.12) 52%, transparent 75%)`,
            backgroundPosition: `${tilt.sheenX}% ${tilt.sheenY}%`,
          }}
        />

        <div className="relative z-10">
          <CardHeader project={project} />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-[#bdb2ff] transition-colors mb-1">
            {project.title}
          </h3>
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">
            {project.role}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
            {project.summary}
          </p>
          <ul className="space-y-2 mb-6">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-primary dark:bg-[#bdb2ff] mt-1.5 shrink-0" />
                <span className="leading-snug">{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10">
          <CardTechStack stack={project.stack} />
        </div>
      </article>
    </div>
  );
}

/* ============================================================================
 * OPTION 4: Interactive Case-Study Expandable View (Clean Default + Deep Dive)
 * ==========================================================================*/
function CardOption4InteractiveDrawer({ project }: { project: ProjectItem }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="group flex flex-col justify-between h-full rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-dark-card p-6 md:p-7 shadow-sm hover:-translate-y-1 hover:shadow-lg hover:border-primary/50 dark:hover:border-[#bdb2ff]/50 transition-all duration-300">
      <div>
        <CardHeader project={project} />
        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-[#bdb2ff] transition-colors mb-1">
          {project.title}
        </h3>
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">
          {project.role}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
          {project.summary}
        </p>

        {/* Interactive Case Study Toggle */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary dark:text-[#bdb2ff] hover:underline mb-4"
        >
          <span>{expanded ? "Hide architecture notes" : "View architecture & highlights"}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200/70 dark:border-white/10 mb-5 space-y-2">
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                  {project.description}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {project.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary dark:bg-[#bdb2ff] mt-1.5 shrink-0" />
                      <span className="leading-snug">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <CardTechStack stack={project.stack} />
    </article>
  );
}

/* ============================================================================
 * ENTRANCE ANIMATION DEMOS
 * ==========================================================================*/
type EntranceStyle = "thrown" | "fade-blur" | "scale-cascade";

export default function PlaygroundPage() {
  const [entranceStyle, setEntranceStyle] = useState<EntranceStyle>("fade-blur");
  const [replayKey, setReplayKey] = useState(0);
  const entranceSectionRef = useRef<HTMLElement>(null);

  const replayEntrance = (style?: EntranceStyle) => {
    if (style) setEntranceStyle(style);
    setReplayKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <style>{`
        @keyframes pastelBorderShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-pastel-border {
          animation: pastelBorderShift 3.5s ease infinite;
        }
      `}</style>

      {/* Top Breadcrumb + Header */}
      <div className="mb-14">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary dark:text-[#bdb2ff] hover:underline mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Main Portfolio</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-primary dark:text-[#bdb2ff]">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Playground
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mt-1">
              Project Card Hover &amp; Entrance Lab
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 max-w-2xl">
              Compare all 4 pointer/hover interactions and 3 scroll entrance animations side-by-side
              using your live projects. Tell me which combination you want applied to{" "}
              <code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/10">
                ProjectCard.tsx
              </code>{" "}
              and{" "}
              <code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/10">
                Projects.tsx
              </code>
              .
            </p>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* PART 1: ALL 4 HOVER / POINTER INTERACTION PROTOTYPES              */}
      {/* ================================================================= */}
      <div className="space-y-16">
        {/* Option 1 */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-primary dark:text-[#bdb2ff] font-bold">
                Option 01 • Recommended
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                Cursor Spotlight Glow + Subtle Lift
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Radial pastel spotlight tracks cursor inside the card with a smooth -6px lift and crisp shadow bloom. No 3D text blur.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((p) => (
              <CardOption1Spotlight key={`opt1-${p.id}`} project={p} />
            ))}
          </div>
        </section>

        {/* Option 2 */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-primary dark:text-[#bdb2ff] font-bold">
                Option 02
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                Animated Pastel Gradient Border + Smooth Lift
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Clean minimalist resting card that illuminates with a flowing rainbow pastel border and soft ambient glow on hover.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((p) => (
              <CardOption2PastelBorder key={`opt2-${p.id}`} project={p} />
            ))}
          </div>
        </section>

        {/* Option 3 */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-primary dark:text-[#bdb2ff] font-bold">
                Option 03
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                Toned-Down 3.5deg Smooth Tilt + Glass Sheen
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Subtle physical depth without aggressive warping or bouncy snap-back jitter, paired with a soft light sheen sweep.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((p) => (
              <CardOption3SmoothTilt key={`opt3-${p.id}`} project={p} />
            ))}
          </div>
        </section>

        {/* Option 4 */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-primary dark:text-[#bdb2ff] font-bold">
                Option 04
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                Compact Card + Expandable Case Study Drawer
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Keeps cards shorter and scannable at first glance; recruiters click &ldquo;View architecture &amp; highlights&rdquo; to expand details smoothly.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {projectsData.map((p) => (
              <CardOption4InteractiveDrawer key={`opt4-${p.id}`} project={p} />
            ))}
          </div>
        </section>
      </div>

      {/* ================================================================= */}
      {/* PART 2: REPLAYABLE ENTRANCE / SCROLL ANIMATION COMPARATOR         */}
      {/* ================================================================= */}
      <section
        ref={entranceSectionRef}
        className="mt-24 pt-14 border-t border-gray-200/80 dark:border-white/10"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-primary dark:text-[#bdb2ff] font-bold">
              <Layers className="w-3.5 h-3.5" />
              Entrance Animation Lab
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mt-1">
              Card Scroll / Entrance Styles
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
              Pick a preset below or click Replay to preview how the 3 cards enter the viewport.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => replayEntrance("fade-blur")}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                entranceStyle === "fade-blur"
                  ? "bg-primary text-white border-primary shadow-sm"
                  : "bg-white dark:bg-dark-card text-gray-700 dark:text-gray-200 border-gray-200 dark:border-white/10 hover:border-primary/50"
              }`}
            >
              B. Staggered Fade-Up + Blur Clear (Recommended)
            </button>

            <button
              type="button"
              onClick={() => replayEntrance("scale-cascade")}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                entranceStyle === "scale-cascade"
                  ? "bg-primary text-white border-primary shadow-sm"
                  : "bg-white dark:bg-dark-card text-gray-700 dark:text-gray-200 border-gray-200 dark:border-white/10 hover:border-primary/50"
              }`}
            >
              C. Crisp Scale Cascade
            </button>

            <button
              type="button"
              onClick={() => replayEntrance("thrown")}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                entranceStyle === "thrown"
                  ? "bg-primary text-white border-primary shadow-sm"
                  : "bg-white dark:bg-dark-card text-gray-700 dark:text-gray-200 border-gray-200 dark:border-white/10 hover:border-primary/50"
              }`}
            >
              A. Current Thrown Physics
            </button>

            <button
              type="button"
              onClick={() => replayEntrance()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay</span>
            </button>
          </div>
        </div>

        <div
          key={`${entranceStyle}-${replayKey}`}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-hidden p-2 -m-2"
        >
          {projectsData.map((project, idx) => {
            if (entranceStyle === "thrown") {
              const dir = idx % 2 === 0 ? -240 : 240;
              const rot = idx % 2 === 0 ? -12 : 12;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: dir, y: 25, rotate: rot, scale: 0.85 }}
                  animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 17,
                    mass: 0.85,
                    delay: idx * 0.12,
                  }}
                >
                  <CardOption1Spotlight project={project} />
                </motion.div>
              );
            }

            if (entranceStyle === "scale-cascade") {
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                    delay: idx * 0.1,
                  }}
                >
                  <CardOption1Spotlight project={project} />
                </motion.div>
              );
            }

            // Default: "fade-blur"
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                  delay: idx * 0.1,
                }}
              >
                <CardOption1Spotlight project={project} />
              </motion.div>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
          <Eye className="w-3.5 h-3.5 text-primary" />
          <span>
            Note: In production, entrance animations trigger cleanly on scroll (`whileInView` with{" "}
            <code>viewport=&#123;&#123; once: true, amount: 0.2 &#125;&#125;</code>) so initial SSR text remains SEO-crawlable.
          </span>
        </p>
      </section>
    </div>
  );
}

