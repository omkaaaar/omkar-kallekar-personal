"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { personalDetails } from "@/data/portfolioData";
import {
  ArrowRight,
  Mail,
  Copy,
  Check,
  Clock,
  Code2,
  MapPin,
  Zap,
  Cloud,
  Github,
  Linkedin,
} from "lucide-react";
import ThrownObject from "./ThrownObject";
import { copyToClipboard } from "@/lib/clipboard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TECH_MARQUEE = [
  { name: "React.js", role: "Frontend UI Architecture", color: "#9bf6ff" },
  { name: "TypeScript", role: "Type-Safe Systems", color: "#a0c4ff" },
  { name: "JavaScript", role: "ES6+ Web Engineering", color: "#fdffb6" },
  { name: "Node.js", role: "Backend Runtime", color: "#caffbf" },
  { name: "Express.js", role: "REST APIs & Gateways", color: "#bdb2ff" },
  { name: "Tailwind CSS", role: "Responsive UI Systems", color: "#9bf6ff" },
  { name: "MongoDB", role: "NoSQL Document Stores", color: "#ffadad" },
  { name: "MySQL", role: "Relational Databases", color: "#fed9b7" },
  { name: "GCP Cloud Run", role: "Serverless Containers", color: "#ffd6a5" },
  { name: "Next.js", role: "SSR & App Router", color: "#ffc6ff" },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const leftColParallaxRef = useRef<HTMLDivElement>(null);
  const rightCardParallaxRef = useRef<HTMLDivElement>(null);
  const marqueeParallaxRef = useRef<HTMLDivElement>(null);
  const devCardRef = useRef<HTMLDivElement>(null);

  const [localTime, setLocalTime] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Live IST Clock (Bengaluru)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setLocalTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const copyEmail = async () => {
    const ok = await copyToClipboard(personalDetails.email);
    setCopyStatus(ok ? "copied" : "failed");
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyStatus("idle"), 2400);
  };

  // 3D tilt micro-interaction on the Developer Card (fine hover pointers & no reduced motion)
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!devCardRef.current) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    const rect = devCardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(devCardRef.current, {
      rotateY: relX * 8,
      rotateX: -relY * 8,
      scale: 1.015,
      duration: 0.3,
      ease: "power2.out",
      transformPerspective: 800,
      overwrite: "auto",
    });
  };

  const handleCardMouseLeave = () => {
    if (!devCardRef.current) return;
    gsap.to(devCardRef.current, {
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      duration: 0.6,
      ease: "elastic.out(1, 0.4)",
      overwrite: "auto",
    });
  };

  useGSAP(
    () => {
      if (!heroRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Differential Scroll Parallax
        if (leftColParallaxRef.current) {
          gsap.to(leftColParallaxRef.current, {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (rightCardParallaxRef.current) {
          gsap.to(rightCardParallaxRef.current, {
            yPercent: -15,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (marqueeParallaxRef.current) {
          gsap.to(marqueeParallaxRef.current, {
            yPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="min-h-[100dvh] pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col justify-center relative z-10"
    >
      {/* 2-Column Asymmetric Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* ======================================================== */}
        {/* LEFT 7 COLUMNS: Headline, Pitch & Action Buttons         */}
        {/* ======================================================== */}
        <div
          ref={leftColParallaxRef}
          className="lg:col-span-7 flex flex-col items-start text-left will-change-transform"
        >
          {/* Eyebrow Pill */}
          <ThrownObject direction="top-left" distance={200} rotation={8} delay={0.05}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#bdb2ff]/20 dark:bg-[#bdb2ff]/15 border border-[#bdb2ff]/40 text-xs sm:text-sm font-semibold text-[#5b21b6] dark:text-[#bdb2ff] mb-6 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" aria-hidden="true" />
              <span>Associate Software Engineer @ Accenture • Open to Work</span>
            </div>
          </ThrownObject>

          {/* Kinetic High-Impact Headline */}
          <ThrownObject direction="left" distance={300} rotation={12} delay={0.12}>
            <h1 className="text-[clamp(2.15rem,5vw,3.75rem)] font-black tracking-tight text-slate-900 dark:text-white leading-[1.08] [text-wrap:balance]">
              Full Stack &amp;{" "}
              <span className="text-primary dark:text-[#bdb2ff]">
                Frontend Software Engineer.
              </span>
            </h1>
          </ThrownObject>

          {/* Value Pitch Description */}
          <ThrownObject direction="right" distance={250} rotation={10} delay={0.18}>
            <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-gray-300 max-w-2xl leading-relaxed">
              Hi, I&apos;m <strong className="text-slate-900 dark:text-white font-bold">{personalDetails.name}</strong>, a software developer in{" "}
              <strong className="text-slate-900 dark:text-white font-semibold">Bengaluru, India</strong> with 2 years of experience building scalable web applications with{" "}
              <span className="font-semibold text-primary dark:text-[#bdb2ff]">React.js, TypeScript, JavaScript, Node.js, and Express.js</span>. Currently engineering enterprise platforms at{" "}
              <span className="font-semibold text-primary dark:text-[#bdb2ff]">Accenture</span> &amp; building{" "}
              <a
                href="https://algo-node.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary dark:text-[#bdb2ff] hover:underline"
              >
                AlgoNode
              </a>
              .
            </p>
          </ThrownObject>

          {/* Magnetic CTA Action Buttons */}
          <ThrownObject direction="left" distance={240} rotation={6} delay={0.24}>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-3.5 mt-8 w-full sm:w-auto">
              <Link
                href="#projects"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-sm shadow-[0_10px_25px_-5px_rgba(112,100,230,0.4)] dark:shadow-[0_10px_25px_-5px_rgba(189,178,255,0.25)] transition-all [@media(hover:hover)]:hover:scale-105 active:scale-[0.98]"
              >
                <span>Explore Featured Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#contact"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#bdb2ff]/50 dark:border-white/15 bg-white/95 dark:bg-white/5 hover:border-primary text-slate-800 dark:text-gray-200 font-bold text-sm transition-all hover:bg-white shadow-[0_6px_18px_-6px_rgba(112,100,230,0.16)] active:scale-[0.98]"
              >
                <Mail className="w-4 h-4 text-primary" />
                <span>Get In Touch</span>
              </Link>

              <button
                type="button"
                onClick={copyEmail}
                aria-live="polite"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-[#bdb2ff]/45 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-gray-300 hover:border-primary transition-all bg-white/90 dark:bg-white/5 shadow-[0_4px_14px_-4px_rgba(112,100,230,0.12)] active:scale-[0.98]"
                title="Copy email to clipboard"
              >
                {copyStatus === "copied" ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {copyStatus === "copied"
                    ? "Email copied"
                    : copyStatus === "failed"
                      ? "Copy failed — use Get in Touch"
                      : personalDetails.email}
                </span>
              </button>
            </div>
          </ThrownObject>
        </div>

        {/* ======================================================== */}
        {/* RIGHT 5 COLUMNS: Developer Bento Telemetry Card           */}
        {/* ======================================================== */}
        <div
          ref={rightCardParallaxRef}
          className="lg:col-span-5 flex flex-col gap-4 will-change-transform"
        >
          <ThrownObject direction="right" distance={320} rotation={12} delay={0.16}>
            <div
              ref={devCardRef}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              onPointerCancel={handleCardMouseLeave}
              onBlur={handleCardMouseLeave}
              className="relative rounded-3xl p-6 bg-white/95 dark:bg-[#1c1936]/95 border border-[#bdb2ff]/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_20px_45px_-12px_rgba(112,100,230,0.12)] backdrop-blur-xl transition-shadow will-change-transform [transform-style:preserve-3d]"
            >
              {/* Photo & Identity Header */}
              <div className="flex items-center gap-4 mb-5 pb-4 border-b border-slate-200/80 dark:border-white/10">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-primary/40 shadow-md shrink-0">
                  <Image
                    src="/images/profile-img.jpg"
                    alt="Omkar Kallekar — React.js, TypeScript and Full-Stack Software Engineer in Bengaluru"
                    fill
                    sizes="64px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div>
                  <p className="text-lg font-black text-slate-900 dark:text-white">
                    {personalDetails.name}
                  </p>
                  <p className="text-xs text-primary dark:text-[#bdb2ff] font-semibold">
                    Associate Software Engineer @ Accenture
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400 font-mono mt-0.5">
                    <MapPin className="w-3 h-3 text-primary dark:text-[#bdb2ff]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Bengaluru, India</span>
                  </span>
                </div>
              </div>

              {/* Real-Time Telemetry Items */}
              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 rounded-2xl bg-[#f8f7ff] dark:bg-white/5 border border-[#bdb2ff]/25 dark:border-white/5 flex flex-wrap items-center justify-between gap-2 min-w-0">
                  <span className="text-slate-600 dark:text-gray-300 flex items-center gap-1.5 shrink-0">
                    <Zap className="w-3.5 h-3.5 text-amber-500" strokeWidth={1.75} aria-hidden="true" />
                    <span>Core Stack</span>
                  </span>
                  <span className="font-bold text-slate-800 dark:text-gray-100 text-right">
                    React.js • TypeScript • Node.js
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-[#f8f7ff] dark:bg-white/5 border border-[#bdb2ff]/25 dark:border-white/5 flex flex-wrap items-center justify-between gap-2 min-w-0">
                  <span className="text-slate-600 dark:text-gray-300 flex items-center gap-1.5 shrink-0">
                    <Cloud className="w-3.5 h-3.5 text-emerald-500" strokeWidth={1.75} aria-hidden="true" />
                    <span>Cloud Runtime</span>
                  </span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 text-right">
                    GCP Cloud Run • Serverless
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-[#f8f7ff] dark:bg-white/5 border border-[#bdb2ff]/25 dark:border-white/5 flex flex-wrap items-center justify-between gap-2 min-w-0">
                  <span className="text-slate-600 dark:text-gray-300 flex items-center gap-1.5 shrink-0">
                    <Clock className="w-3.5 h-3.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
                    <span>Local Time</span>
                  </span>
                  <span className="font-bold text-[#5c4ec8] dark:text-[#bdb2ff] text-right tabular-nums">
                    {localTime || "--:--:--"} (IST)
                  </span>
                </div>
              </div>

              {/* Quick Profile Links */}
              <div className="mt-4 pt-2 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-2 text-xs font-semibold">
                <a
                  href={personalDetails.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[32px] px-2 -ml-2 rounded-lg text-slate-600 dark:text-gray-300 hover:text-primary transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalDetails.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[32px] px-2 rounded-lg text-slate-600 dark:text-gray-300 hover:text-primary transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${personalDetails.email}`}
                  aria-label={`Email ${personalDetails.name}`}
                  className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[32px] px-2 -mr-2 rounded-lg text-primary dark:text-[#bdb2ff] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </ThrownObject>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 4. INFINITE 60FPS TECH STACK MARQUEE TICKER              */}
      {/* ======================================================== */}
      <div
        ref={marqueeParallaxRef}
        className="will-change-transform w-full mt-16 pt-8 border-t border-[#bdb2ff]/30 dark:border-white/10"
      >
        <ThrownObject direction="top-right" distance={160} rotation={4} delay={0.28}>
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Code2 className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-gray-400 font-mono">
                Core Technologies &amp; Production Stack
              </span>
            </div>

            <div className="overflow-hidden py-1 relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <div className="animate-hero-ticker gap-3">
                {TECH_MARQUEE.concat(TECH_MARQUEE).map((tech, i) => (
                  <div
                    key={i}
                    aria-hidden={i >= TECH_MARQUEE.length ? true : undefined}
                    className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/95 dark:bg-[#1c1936]/80 backdrop-blur-md border border-[#bdb2ff]/35 dark:border-white/10 shadow-[0_4px_12px_-4px_rgba(112,100,230,0.1)] hover:border-primary transition-all whitespace-nowrap group shrink-0"
                  >
                    <span
                      className="w-2 h-2 rounded-full ring-1 ring-slate-900/15 dark:ring-white/15"
                      style={{ backgroundColor: tech.color }}
                    />
                    <span className="text-xs font-bold text-slate-800 dark:text-gray-100 group-hover:text-primary transition-colors">
                      {tech.name}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-gray-400 font-mono hidden sm:inline">
                      • {tech.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ThrownObject>
      </div>
    </section>
  );
}
