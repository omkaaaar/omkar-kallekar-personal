"use client";

import { useState, useRef, useEffect } from "react";
import { personalDetails } from "@/data/portfolioData";
import { copyToClipboard } from "@/lib/clipboard";
import { Mail, MapPin, Copy, CheckCheck, Linkedin, Github, ExternalLink } from "lucide-react";
import ThrownObject from "./ThrownObject";

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const copyEmail = async () => {
    const ok = await copyToClipboard(personalDetails.email);
    setCopyStatus(ok ? "copied" : "failed");
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyStatus("idle"), 2500);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto scroll-mt-16 overflow-hidden">
      <ThrownObject direction="top-left">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight [text-wrap:balance]">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-gray-300 max-w-lg mx-auto">
            Open to React.js, frontend, and full-stack software engineering roles at product
            companies and remote teams.
          </p>
        </div>
      </ThrownObject>

      <div className="flex flex-col items-center gap-6 max-w-xl mx-auto">
        {/* Card - Thrown from right */}
        <ThrownObject direction="right" distance={350} rotation={14} className="w-full">
          <div className="w-full p-6 sm:p-8 rounded-2xl border border-[#bdb2ff]/35 dark:border-white/10 bg-white dark:bg-dark-card shadow-[0_10px_30px_-10px_rgba(112,100,230,0.10)] hover:border-[#7064e6]/55 dark:hover:border-[#bdb2ff]/50 transition-colors space-y-6">
            {/* Email row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="p-2 rounded-lg bg-[#bdb2ff]/15 text-primary dark:text-[#bdb2ff] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-300 truncate">
                  {personalDetails.email}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 w-full sm:w-auto shrink-0">
                {/* Copy button */}
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-live="polite"
                  aria-label="Copy email address"
                  className="flex-1 sm:flex-initial min-h-[44px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                >
                  {copyStatus === "copied" ? (
                    <>
                      <CheckCheck className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                      <span className="text-emerald-700 dark:text-emerald-400">Copied</span>
                    </>
                  ) : copyStatus === "failed" ? (
                    <span className="text-amber-600 dark:text-amber-400">Use Email Me</span>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                {/* mailto link */}
                <a
                  href={`mailto:${personalDetails.email}`}
                  className="flex-1 sm:flex-initial min-h-[44px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-medium transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Email Me</span>
                </a>
              </div>
            </div>

            {/* Divider */}
            <hr className="border-slate-200/80 dark:border-white/10" />

            {/* LinkedIn row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="p-2 rounded-lg bg-[#bdb2ff]/15 text-primary dark:text-[#bdb2ff] shrink-0">
                  <Linkedin className="w-4 h-4" />
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-300">LinkedIn Profile</span>
              </div>
              <a
                href={personalDetails.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Omkar Kallekar LinkedIn profile"
                className="w-full sm:w-auto min-h-[44px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Profile</span>
              </a>
            </div>

            {/* Divider */}
            <hr className="border-slate-200/80 dark:border-white/10" />

            {/* GitHub row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="p-2 rounded-lg bg-[#bdb2ff]/15 text-primary dark:text-[#bdb2ff] shrink-0">
                  <Github className="w-4 h-4" />
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-300">GitHub Profile</span>
              </div>
              <a
                href={personalDetails.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Omkar Kallekar GitHub repositories"
                className="w-full sm:w-auto min-h-[44px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Repositories</span>
              </a>
            </div>

            {/* Divider */}
            <hr className="border-slate-200/80 dark:border-white/10" />

            {/* Location */}
            <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
              <div className="p-2 rounded-lg bg-[#bdb2ff]/15 text-primary dark:text-[#bdb2ff] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <span>{personalDetails.location}</span>
            </div>
          </div>
        </ThrownObject>

        <p className="text-xs text-slate-600 dark:text-gray-400 text-center">
          Reach out by email or LinkedIn for engineering roles, technical interviews, or project
          collaborations.
        </p>
      </div>
    </section>
  );
}
