"use client";

import React, { useRef } from "react";
import { experienceData, ExperienceItem } from "@/data/portfolioData";
import { Briefcase, Calendar, MapPin, Zap, Layers } from "lucide-react";
import ThrownObject from "./ThrownObject";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function ExperienceCardItem({ item, index }: { item: ExperienceItem; index: number }) {
  const impactBadges = [
    { label: "Enterprise Microservices & Cloud Run", icon: Zap },
    { label: "Production Full-Stack Workflows", icon: Layers },
  ];

  return (
    <article className="p-6 md:p-8 rounded-2xl border border-[#bdb2ff]/35 dark:border-white/10 bg-white dark:bg-dark-card shadow-[0_10px_30px_-10px_rgba(112,100,230,0.10)]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {item.role}
            </h3>
            {impactBadges[index] && (() => {
              const BadgeIcon = impactBadges[index].icon;
              return (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                  <BadgeIcon className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                  <span>{impactBadges[index].label}</span>
                </span>
              );
            })()}
          </div>
          <div className="flex items-center gap-2 text-primary dark:text-[#bdb2ff] font-semibold text-sm mt-0.5">
            <Briefcase className="w-4 h-4" />
            <span>{item.company}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-gray-400">
          <span className="inline-flex items-center gap-1 font-mono tabular-nums">
            <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            {item.period}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            {item.location}
          </span>
        </div>
      </div>

      <ul className="space-y-2 mt-4 text-sm text-slate-700 dark:text-gray-300">
        {item.highlights.map((bullet, bIdx) => (
          <li key={bIdx} className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary dark:bg-[#bdb2ff] mt-2 flex-shrink-0" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineLaserRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!timelineLaserRef.current || !containerRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          timelineLaserRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
              end: "bottom 75%",
              scrub: 0.3,
            },
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(timelineLaserRef.current, { scaleY: 1 });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto scroll-mt-16 overflow-hidden">
      <ThrownObject direction="top-right">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
            Work Experience
          </h2>
        </div>
      </ThrownObject>

      {/* Timeline Layout with Glowing Laser Trace */}
      <div ref={containerRef} className="relative pl-6 sm:pl-10 space-y-10">
        {/* Background Guide Line */}
        <div className="absolute left-2.5 sm:left-4 top-4 bottom-4 w-1 bg-[#bdb2ff]/30 dark:bg-white/10 rounded-full" />

        {/* Active Glowing Laser Trace Line (Driven by GSAP ScrollTrigger) */}
        <div
          ref={timelineLaserRef}
          className="absolute left-2.5 sm:left-4 top-4 bottom-4 w-1 bg-gradient-to-b from-[#7064e6] via-[#38bdf8] to-[#e879f9] dark:from-[#bdb2ff] dark:via-[#9bf6ff] dark:to-[#ffc6ff] rounded-full origin-top shadow-[0_0_12px_rgba(112,100,230,0.45)] dark:shadow-[0_0_14px_rgba(189,178,255,0.7)] pointer-events-none"
          style={{ transform: "scaleY(0)" }}
        />

        {experienceData.map((item, index) => (
          <div key={index} className="relative">
            {/* Timeline Checkpoint Node */}
            <div className="absolute -left-[24px] sm:-left-[34px] top-6 w-6 h-6 rounded-full bg-white dark:bg-[#121124] border-2 border-[#bdb2ff] shadow-md flex items-center justify-center z-10">
              <span className="w-2 h-2 rounded-full bg-primary" />
            </div>

            <ThrownObject
              direction={index % 2 === 0 ? "left" : "right"}
              distance={320}
              rotation={12}
              delay={index * 0.15}
            >
              <ExperienceCardItem item={item} index={index} />
            </ThrownObject>
          </div>
        ))}
      </div>
    </section>
  );
}
