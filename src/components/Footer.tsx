import { personalDetails } from "@/data/portfolioData";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#bdb2ff]/35 dark:border-white/10 pt-12 pb-[max(3rem,env(safe-area-inset-bottom))] px-4 sm:px-6 lg:px-8 bg-[#f1effc]/80 dark:bg-dark">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            omkar<span className="text-primary font-black">.</span>
          </span>
          <p className="text-xs text-slate-600 dark:text-gray-400 mt-1">
            Built with Next.js (App Router), TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href={personalDetails.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] flex items-center justify-center rounded-full border border-[#bdb2ff]/40 dark:border-white/10 bg-white/80 dark:bg-transparent text-slate-600 dark:text-gray-400 hover:text-primary hover:border-primary dark:hover:text-[#bdb2ff] dark:hover:border-[#bdb2ff] transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={personalDetails.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] flex items-center justify-center rounded-full border border-[#bdb2ff]/40 dark:border-white/10 bg-white/80 dark:bg-transparent text-slate-600 dark:text-gray-400 hover:text-primary hover:border-primary dark:hover:text-[#bdb2ff] dark:hover:border-[#bdb2ff] transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personalDetails.email}`}
            aria-label="Send Email"
            className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] flex items-center justify-center rounded-full border border-[#bdb2ff]/40 dark:border-white/10 bg-white/80 dark:bg-transparent text-slate-600 dark:text-gray-400 hover:text-primary hover:border-primary dark:hover:text-[#bdb2ff] dark:hover:border-[#bdb2ff] transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-slate-600 dark:text-gray-400">
          © {currentYear} Omkar Kallekar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
