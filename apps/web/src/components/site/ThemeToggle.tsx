"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`w-10 h-10 rounded-full border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/85 text-[#0B1215] dark:text-zinc-200 hover:border-[#008A7E] dark:hover:border-[#00E5D1] hover:text-[#007A70] dark:hover:text-[#00E5D1] flex items-center justify-center transition-colors duration-200 cursor-pointer shrink-0 ${className}`}
    >
      {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}
