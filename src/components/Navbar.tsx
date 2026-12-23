import { site } from "@/config/portal";
import SearchButton from "./SearchButton";
import ThemeToggle from "./ThemeToggle";

/** 顶部导航：品牌 + 搜索入口 + 主题切换 */
export default function Navbar() {
  return (
    <header className="fixed top-0 z-40 w-full">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <a href="#apps" className="group flex items-center gap-3">
          <span className="logo-mark" aria-hidden>
            {site.logo}
          </span>
          <span className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold tracking-wide text-fg">{site.name}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
              {site.codeName}
            </span>
          </span>
        </a>

        <div className="flex items-center gap-3">
          <SearchButton className="hidden h-9 items-center gap-2 rounded-full border border-line bg-surface/50 px-4 sm:flex" />
          <ThemeToggle />
        </div>
      </div>
      {/* 顶部渐隐分隔，增加层次感 */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-line to-transparent" />
    </header>
  );
}
