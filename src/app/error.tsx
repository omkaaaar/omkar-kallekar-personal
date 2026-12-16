"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-4 text-center bg-[#f8f7ff] dark:bg-dark">
      <p className="text-xs uppercase tracking-widest font-bold text-red-600 dark:text-red-400 mb-2">
        Render Error
      </p>
      <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
        This page couldn&apos;t load
      </h1>
      <p className="text-slate-600 dark:text-gray-300 text-sm max-w-md mb-8 leading-relaxed">
        An unexpected error prevented the portfolio from rendering. Reload this view, or return to
        the home page.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors shadow-sm"
        >
          Reload view
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl border border-[#bdb2ff]/50 dark:border-white/15 bg-white dark:bg-dark-card text-slate-800 dark:text-gray-200 text-sm font-semibold hover:border-primary transition-colors"
        >
          Back to portfolio
        </Link>
      </div>
    </div>
  );
}
