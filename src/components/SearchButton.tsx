"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

/** 触发全局命令面板（⌘K）的按钮，导航栏与 Hero 中共用。 */
export default function SearchButton({ className }: { className?: string }) {
  const open = () => window.dispatchEvent(new Event("nexus:open-search"));

  return (
    <button
      type="button"
      onClick={open}
      className={cn(
        "group flex items-center gap-2.5 text-muted transition-colors duration-300 hover:text-fg",
        className,
      )}
    >
      <Search className="h-4 w-4" />
      <span className="text-sm">搜索或跳转应用…</span>
      <kbd className="kbd">⌘K</kbd>
    </button>
  );
}
