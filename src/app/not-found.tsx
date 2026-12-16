import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-4 text-center bg-[#f8f7ff] dark:bg-dark">
      <p className="text-xs uppercase tracking-widest font-bold text-primary dark:text-[#bdb2ff] mb-2 font-mono">
        404
      </p>
      <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
        Page not found
      </h1>
      <p className="text-slate-600 dark:text-gray-300 text-sm max-w-md mb-8 leading-relaxed">
        The link you followed may be broken or the page has been removed. Return to the portfolio
        home page to view experience and projects.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors shadow-sm"
      >
        Back to portfolio
      </Link>
    </div>
  );
}
