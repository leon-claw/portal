"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Search, CornerDownLeft, Sun, Moon, Zap } from "lucide-react";
import type { AppItem, Category } from "@/config/types";
import { cn, matchScore } from "@/lib/utils";
import { isLightTheme, subscribeTheme } from "@/lib/theme";

/**
 * 全局命令面板：⌘K / Ctrl+K 呼出，
 * 支持模糊搜索应用、方向键选择、回车直达。
 */
export default function CommandPalette({
  apps,
  categories,
}: {
  apps: AppItem[];
  categories: Category[];
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const isLight = useSyncExternalStore(subscribeTheme, isLightTheme, () => false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const categoryOf = useCallback(
    (id: string) => categories.find((c) => c.id === id),
    [categories],
  );

  /** 候选项：应用 + 内置动作 */
  const appResults = useMemo(() => {
    const scored = apps
      .map((app) => ({
        app,
        score: matchScore(query, {
          name: app.name,
          tags: app.tags,
          description: app.description,
          category: categoryOf(app.category)?.name,
        }),
      }))
      .filter((s) => s.score >= 0);
    if (!query.trim()) {
      // 无输入时：推荐优先，其余按名称
      return scored
        .sort((a, b) => Number(b.app.featured ?? false) - Number(a.app.featured ?? false))
        .map((s) => s.app);
    }
    return scored
      .sort((a, b) => b.score - a.score)
      .map((s) => s.app);
  }, [apps, query, categoryOf]);

  const actions = useMemo(
    () => [
      {
        id: "action:theme",
        label: "切换深浅色主题",
        hint: "主题",
        run: () => document.documentElement.classList.toggle("light"),
      },
    ],
    [],
  );

  const total = appResults.length + actions.length;

  const openPanel = useCallback(() => {
    setOpen(true);
    setQuery("");
    setActive(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  // 快捷键与全局事件
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => (v ? false : true));
        if (!open) {
          setQuery("");
          setActive(0);
          requestAnimationFrame(() => inputRef.current?.focus());
        }
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => openPanel();
    window.addEventListener("keydown", onKey);
    window.addEventListener("nexus:open-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("nexus:open-search", onOpen);
    };
  }, [open, openPanel]);

  // 打开时锁定背景滚动
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  const jump = (app: AppItem) => {
    window.open(app.url, app.url.startsWith("/") ? "_self" : "_blank", "noopener");
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % total);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i - 1 + total) % total);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active < appResults.length) {
        const app = appResults[active];
        if (app) jump(app);
      } else {
        actions[active - appResults.length]?.run();
        setOpen(false);
      }
    }
  };

  // 激活项滚动到可视区域
  useEffect(() => {
    listRef.current
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [active, query]);

  return (
    <div
      className={cn(
        "command-palette fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]",
        open && "open",
      )}
      style={{ pointerEvents: open ? "auto" : "none" }}
    >
      {/* 遮罩 */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        style={{ opacity: open ? 1 : 0 }}
        onClick={() => setOpen(false)}
      />

      {/* 面板 */}
      <div
        className="palette-panel relative w-full max-w-xl overflow-hidden rounded-2xl border border-line shadow-2xl"
        role="combobox"
        aria-expanded={open}
        aria-controls="palette-list"
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Search className="h-4.5 w-4.5 text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="搜索应用、标签或分类…"
            className="flex-1 bg-transparent text-fg placeholder:text-muted focus:outline-none"
          />
          <kbd className="kbd">ESC</kbd>
        </div>

        <div ref={listRef} className="max-h-[50vh] overflow-y-auto p-2" id="palette-list">
          {appResults.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-10 text-muted">
              <Zap className="h-5 w-5" />
              <p className="text-sm">没有找到匹配的应用</p>
            </div>
          )}

          {appResults.length > 0 && (
            <div className="mb-1">
              <p className="section-label">应用</p>
              {appResults.map((app, i) => {
                const cat = categoryOf(app.category);
                return (
                  <button
                    key={app.id}
                    type="button"
                    data-active={active === i}
                    className="palette-item"
                    style={{ "--app-color": app.color ?? "#8b9cf4" } as React.CSSProperties}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => jump(app)}
                  >
                    <AppGlyph app={app} size="sm" />
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block truncate text-sm text-fg">{app.name}</span>
                      <span className="block truncate text-xs text-muted">{app.description}</span>
                    </span>
                    {cat && <span className="chip">{cat.name}</span>}
                    {active === i && (
                      <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-muted" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <div>
            <p className="section-label">动作</p>
            {actions.map((action, i) => {
              const index = appResults.length + i;
              return (
                <button
                  key={action.id}
                  type="button"
                  data-active={active === index}
                  className="palette-item"
                  onMouseEnter={() => setActive(index)}
                  onClick={() => {
                    action.run();
                    setOpen(false);
                  }}
                >
                  <span className="glyph glyph-soft">
                    {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                  </span>
                  <span className="flex-1 text-left text-sm text-fg">{action.label}</span>
                  {active === index && <CornerDownLeft className="h-3.5 w-3.5 text-muted" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-4 border-t border-line px-5 py-2.5 text-[11px] text-muted">
          <span className="flex items-center gap-1.5">
            <kbd className="kbd">↑↓</kbd> 选择
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className="kbd">↵</kbd> 打开
          </span>
          <span className="ml-auto">{appResults.length} 个应用</span>
        </div>
      </div>
    </div>
  );
}

/** 应用图标：emoji / 图片 URL / 渐变首字母，卡片与列表共用 */
export function AppGlyph({
  app,
  size = "md",
}: {
  app: AppItem;
  size?: "sm" | "md";
}) {
  const sizeCls = size === "sm" ? "size-8 text-sm" : "size-12 text-lg";
  const style = { "--app-color": app.color ?? "#8b9cf4" } as React.CSSProperties;

  if (app.icon && /^https?:\/\//.test(app.icon)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- 图标 URL 由配置自由指定，不走图片优化管线
      <img
        src={app.icon}
        alt=""
        className={`${sizeCls} shrink-0 rounded-lg object-cover`}
        style={style}
      />
    );
  }

  return (
    <span
      className={`${sizeCls} glyph shrink-0`}
      style={style}
      aria-hidden
    >
      {app.icon || app.name.charAt(0).toUpperCase()}
    </span>
  );
}
