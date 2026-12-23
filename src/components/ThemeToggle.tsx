"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { isLightTheme, subscribeTheme, toggleTheme } from "@/lib/theme";

/**
 * 深浅色主题切换。
 * 默认深色；选择持久化到 localStorage，并由 layout 中的内联脚本提前应用防止闪烁。
 */
export default function ThemeToggle() {
  const isLight = useSyncExternalStore(subscribeTheme, isLightTheme, () => false);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "切换到深色模式" : "切换到浅色模式"}
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface/50 text-muted transition-all duration-300 hover:text-fg hover:border-accent/40 hover:shadow-[0_0_24px_-6px_var(--accent)]"
    >
      <Sun
        className={`h-4 w-4 transition-all duration-500 ${isLight ? "rotate-0 scale-100" : "rotate-90 scale-0"}`}
      />
      <Moon
        className={`absolute h-4 w-4 transition-all duration-500 ${isLight ? "-rotate-90 scale-0" : "rotate-0 scale-100"}`}
      />
    </button>
  );
}
