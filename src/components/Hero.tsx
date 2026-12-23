import { site, apps, categories } from "@/config/portal";
import SearchButton from "./SearchButton";
import Reveal from "./Reveal";
import { AppGlyph } from "./CommandPalette";

/** 首屏：标语 + 统计 + 搜索入口 + 应用跑马灯 */
export default function Hero() {
  const featured = apps.filter((a) => a.featured).length >= 4 ? apps.filter((a) => a.featured) : apps;

  return (
    <section className="relative mx-auto w-full max-w-6xl px-6 pt-36 pb-16 text-center sm:pt-44">
      <Reveal>
        <span className="hero-badge">
          <span className="hero-badge-dot" aria-hidden />
          {site.hero.badge}
        </span>
      </Reveal>

      <Reveal delay={80}>
        <h1 className="mt-8 text-balance text-[clamp(2.2rem,6vw,4.6rem)] font-bold leading-[1.08] tracking-tight text-fg">
          {site.hero.title.replace(site.hero.highlight, "")}
          <span className="text-gradient">{site.hero.highlight}</span>
          {site.hero.title.slice(site.hero.title.indexOf(site.hero.highlight) + site.hero.highlight.length)}
        </h1>
      </Reveal>

      <Reveal delay={160}>
        <p className="mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted sm:text-lg">
          {site.hero.subtitle}
        </p>
      </Reveal>

      <Reveal delay={240}>
        <div className="mt-10 flex flex-col items-center gap-6">
          <SearchButton className="h-13 w-full max-w-md items-center justify-between rounded-2xl border border-line bg-surface/50 pl-5 pr-4 shadow-lg transition-all duration-300 hover:border-accent/40 hover:shadow-[0_0_60px_-18px_var(--accent)]" />
          <div className="flex items-center gap-6 text-xs text-muted">
            <Stat value={apps.length} label="应用服务" />
            <span className="h-4 w-px bg-line" aria-hidden />
            <Stat value={categories.length} label="分类" />
            <span className="h-4 w-px bg-line" aria-hidden />
            <Stat value="∞" label="可扩展" />
          </div>
        </div>
      </Reveal>

      <Reveal delay={320} className="mt-16">
        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group}>
                {featured.map((app) => (
                  <span
                    key={`${group}-${app.id}`}
                    className="marquee-chip"
                    style={{ "--app-color": app.color } as React.CSSProperties}
                  >
                    <AppGlyph app={app} size="sm" />
                    <span className="text-xs font-medium text-fg">{app.name}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Stat({ value, label }: { value: number | string; label: string }) {
  return (
    <span className="flex items-baseline gap-1.5">
      <span className="font-mono text-base font-semibold text-fg">{value}</span>
      <span>{label}</span>
    </span>
  );
}
