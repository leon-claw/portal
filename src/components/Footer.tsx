import { site } from "@/config/portal";

// 构建时求值一次，避免渲染期间读取动态时间导致 Cache Components 报错
const YEAR = new Date().getFullYear();

/** 页脚：品牌 + 配置驱动的外部链接 */
export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="logo-mark" aria-hidden>
            {site.logo}
          </span>
          <div>
            <p className="text-sm font-medium text-fg">{site.name}</p>
            <p className="text-xs text-muted">{site.description}</p>
          </div>
        </div>

        <nav className="flex items-center gap-6 text-sm text-muted">
          {site.footer.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-muted">
          © {YEAR} {site.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
