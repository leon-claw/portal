"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { LayoutGrid, List, Search, Star, X, Compass } from "lucide-react";
import type { AppItem, Category } from "@/config/types";
import { cn, matchScore } from "@/lib/utils";
import {
  getFavorites,
  serverFavorites,
  subscribeFavorites,
  toggleFavorite as toggleFavoriteStore,
} from "@/lib/favorites";
import AppCard from "./AppCard";

/**
 * 应用矩阵：搜索 + 分类过滤 + 收藏置顶 + 网格/列表视图。
 * 所有数据来自 src/config，本组件只负责交互与展示。
 */
export default function AppGrid({
  apps,
  categories,
}: {
  apps: AppItem[];
  categories: Category[];
}) {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>("all");
  const [view, setView] = useState<"grid" | "list">("grid");

  // 收藏：外部 store（localStorage + 事件通知），服务端快照为空，无水合风险
  const favorites = useSyncExternalStore(subscribeFavorites, getFavorites, serverFavorites);

  const toggleFavorite = (id: string) => toggleFavoriteStore(id);

  const categoryName = useCallback(
    (id: string) => categories.find((c) => c.id === id)?.name,
    [categories],
  );

  const filtered = useMemo(() => {
    const matched = apps.filter((app) => {
      if (activeCat !== "all" && app.category !== activeCat) return false;
      if (!query.trim()) return true;
      return (
        matchScore(query, {
          name: app.name,
          tags: app.tags,
          description: app.description,
          category: categoryName(app.category),
        }) >= 0
      );
    });
    // 收藏置顶，其余推荐优先、按名称稳定排序
    return [...matched].sort((a, b) => {
      const favDiff = Number(favorites.includes(b.id)) - Number(favorites.includes(a.id));
      if (favDiff !== 0) return favDiff;
      const featDiff = Number(b.featured ?? false) - Number(a.featured ?? false);
      if (featDiff !== 0) return featDiff;
      return a.name.localeCompare(b.name);
    });
  }, [apps, query, activeCat, favorites, categoryName]);;

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const app of apps) map.set(app.category, (map.get(app.category) ?? 0) + 1);
    return map;
  }, [apps]);

  const showFavoritesDivider =
    favorites.length > 0 && filtered.some((a) => favorites.includes(a.id));

  return (
    <section id="apps" className="relative mx-auto w-full max-w-6xl px-6 pb-24">
      {/* 工具栏 */}
      <div className="mb-8 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <RevealHeading />
          <div className="flex items-center gap-1 rounded-full border border-line bg-surface/50 p-1">
            {(["grid", "list"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-label={v === "grid" ? "网格视图" : "列表视图"}
                onClick={() => setView(v)}
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full transition-all",
                  view === v ? "bg-surface-2 text-fg" : "text-muted hover:text-fg",
                )}
              >
                {v === "grid" ? <LayoutGrid className="h-3.5 w-3.5" /> : <List className="h-3.5 w-3.5" />}
              </button>
            ))}
          </div>
        </div>

        {/* 搜索框 */}
        <div className="group relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted transition-colors group-focus-within:text-accent" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="在这一批应用中搜索名称、标签或描述…"
            className="w-full rounded-2xl border border-line bg-surface/50 py-3.5 pl-11 pr-11 text-sm text-fg placeholder:text-muted transition-all duration-300 focus:border-accent/50 focus:outline-none focus:shadow-[0_0_0_4px_var(--glow)]"
          />
          {query && (
            <button
              type="button"
              aria-label="清空搜索"
              onClick={() => setQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-fg"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* 分类过滤 */}
        <div className="flex flex-wrap items-center gap-2">
          <CategoryPill
            active={activeCat === "all"}
            onClick={() => setActiveCat("all")}
            icon={<Compass className="h-3.5 w-3.5" />}
            label="全部"
            count={apps.length}
          />
          {categories.map((cat) => (
            <CategoryPill
              key={cat.id}
              active={activeCat === cat.id}
              onClick={() => setActiveCat(cat.id)}
              icon={<CategoryDot color={cat.color} />}
              label={cat.name}
              count={counts.get(cat.id) ?? 0}
            />
          ))}
        </div>
      </div>

      {/* 结果区 */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-24 text-muted">
          <Search className="h-6 w-6" />
          <p className="text-sm">没有匹配的应用，换个关键词试试</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCat("all");
            }}
            className="text-sm text-accent underline-offset-4 hover:underline"
          >
            清除筛选条件
          </button>
        </div>
      ) : (
        <div className={cn(view === "grid" ? "card-grid-wrap" : "flex flex-col gap-2")}>
          {filtered.map((app, i) => {
            const isFirstFavorite = showFavoritesDivider && i === 0 && favorites.includes(app.id);
            const showDivider =
              showFavoritesDivider &&
              isFirstFavorite &&
              // 只有当第一名是收藏、而第二名不是收藏时才需要分割线
              filtered.length > 1;
            return (
              <FragmentWrapper key={app.id} divider={showDivider ? "top" : undefined}>
                <AppCard
                  app={app}
                  categoryName={categoryName(app.category)}
                  isFavorite={favorites.includes(app.id)}
                  onToggleFavorite={toggleFavorite}
                  index={i}
                  view={view}
                />
              </FragmentWrapper>
            );
          })}
        </div>
      )}

      <p className="mt-12 text-center text-xs text-muted">
        收藏的应用会自动置顶 · 数据全部来自{" "}
        <code className="mono-chip">src/config/portal.tsx</code>
      </p>
    </section>
  );
}

function CategoryDot({ color }: { color?: string }) {
  return <span className="size-2 rounded-full" style={{ background: color ?? "var(--accent)" }} />;
}

function CategoryPill({
  active,
  onClick,
  icon,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "pill",
        active
          ? "border-accent/50 bg-surface-2 text-fg shadow-[0_0_0_1px_var(--accent),0_0_24px_-8px_var(--accent)]"
          : "text-muted hover:text-fg hover:border-line/60",
      )}
    >
      {icon}
      <span>{label}</span>
      <span className="count">{count}</span>
    </button>
  );
}

function RevealHeading() {
  return (
    <h2 className="text-lg font-semibold text-fg">
      应用矩阵
      <span className="ml-3 text-xs font-normal text-muted">按 ⌘K 全局搜索</span>
    </h2>
  );
}

/** 包一层以便在收藏组与其余应用之间插入分割线 */
function FragmentWrapper({
  children,
  divider,
}: {
  children: React.ReactNode;
  divider?: "top";
}) {
  if (divider === "top") {
    return (
      <>
        <div className="divider-row">
          <span className="divider-line" />
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <Star className="h-3 w-3" /> 已收藏
          </span>
          <span className="divider-line" />
        </div>
        {children}
      </>
    );
  }
  return <>{children}</>;
}
