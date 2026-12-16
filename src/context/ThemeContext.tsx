"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { MotionConfig } from "framer-motion";

interface ThemeContextType {
  isDark: boolean;
  isTransitioning: boolean;
  toggleTheme: () => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  isTransitioning: false,
  toggleTheme: () => {},
  mounted: false,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mounted, setMounted] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const applyTheme = (nextDark: boolean) => {
    setIsDark(nextDark);
    try {
      if (nextDark) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    } catch {
      // Storage unavailable (private browsing / restricted context)
    }
  };

  const toggleTheme = () => {
    if (isTransitioning) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      applyTheme(!isDark);
      return;
    }

    // Phase 1: Throw objects out to the sides (220ms)
    setIsTransitioning(true);

    const t1 = window.setTimeout(() => {
      // Phase 2: Theme swaps while objects are thrown out
      applyTheme(!isDark);

      // Phase 3: Throw objects back into place with kinetic spring physics
      const t2 = window.setTimeout(() => {
        setIsTransitioning(false);
      }, 70);
      timersRef.current.push(t2);
    }, 220);

    timersRef.current.push(t1);
  };

  return (
    <ThemeContext.Provider value={{ isDark, isTransitioning, toggleTheme, mounted }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
