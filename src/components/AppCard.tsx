"use client";

import { useCallback, type CSSProperties, type MouseEvent } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import type { AppItem } from "@/config/types";
import { cn, hostnameOf } from "@/lib/utils";
import { AppGlyph } from "./CommandPalette";

const badgeToneClass: Record<string, string> = {
  blue: "badge-blue",
  green: "badge-green",
  amber: "badge-amber",
  pink: "badge-pink",
  violet: "badge-violet",
  red: "badge-red",
};

/**
 * 应用卡片：
 * - 跟随鼠标的光斑（CSS 变量 --mx / --my）
 * - 悬停时按应用主题色发光
 * - 右上角收藏星标（阻止卡片跳转）
 */
export default function AppCard({
  app,
  categoryName,
  isFavorite,
  onToggleFavorite,
  index = 0,
  view = "grid",
}: {
  app: AppItem;
  categoryName?: string;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  index?: number;
  view?: "grid" | "list";
}) {
  const style = { "--app-color": app.color ?? "#8b9cf4" } as CSSProperties;

  const onMouseMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <a
      href={app.url}
      target={app.url.startsWith("/") ? "_self" : "_blank"}
      rel="noreferrer"
      className={cn(
        "app-card card-spotlight group relative",
        view === "grid" ? "card-grid" : "card-list",
      )}
      style={{ ...style, "--i": index } as CSSProperties}
      onMouseMove={onMouseMove}
      data-animated="true"
    >
      <span
        className="card-glow"
        aria-hidden
      />

      <span className={cn("flex", view === "grid" ? "items-start gap-3.5" : "items-center gap-3.5")}>
        <AppGlyph app={app} />
        <span className={cn("min-w-0 flex-1", view === "grid" ? "" : "flex items-center gap-3")}>
          <span className={cn(view === "grid" ? "block" : "flex-1 min-w-0")}>
            <span className="flex items-center gap-2">
              <span className="truncate text-[15px] font-medium text-fg">{app.name}</span>
              {app.badge && (
                <span className={cn("badge", badgeToneClass[app.badge.tone ?? "blue"])}>
                  {app.badge.label}
                </span>
              )}
            </span>
            <span
              className={cn(
                "block text-[13px] leading-relaxed text-muted",
                view === "grid" ? "mt-1" : "truncate",
              )}
            >
              {app.description}
            </span>
          </span>
          {view === "grid" && (
            <span className="mt-2.5 flex items-center gap-2 text-[11px] text-muted">
              {categoryName && <span className="chip">{categoryName}</span>}
              {app.tags?.slice(0, 2).map((tag) => (
                <span key={tag} className="chip chip-ghost">
                  {tag}
                </span>
              ))}
              <span className="ml-auto opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {hostnameOf(app.url)}
              </span>
            </span>
          )}
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:text-fg group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>

      <button
        type="button"
        aria-label={isFavorite ? "取消收藏" : "收藏"}
        aria-pressed={isFavorite}
        className={cn(
          "favorite-btn absolute",
          view === "grid" ? "right-3 top-3" : "right-14 top-1/2 -translate-y-1/2",
          isFavorite && "on",
        )}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onToggleFavorite(app.id);
        }}
      >
        <Star className={cn("h-4 w-4", isFavorite && "fill-current")} />
      </button>
    </a>
  );
}
