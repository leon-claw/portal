import {
  Sparkles,
  Code,
  Palette,
  Briefcase,
  ChartColumn,
  Server,
  Globe,
  type LucideIcon,
} from "lucide-react";

/** 分类图标名 -> 图标组件 的映射表（配置中的 icon 字段对应这里的 key） */
const iconMap: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  code: Code,
  palette: Palette,
  briefcase: Briefcase,
  chart: ChartColumn,
  server: Server,
  globe: Globe,
};

export function getIcon(name?: string): LucideIcon {
  return (name && iconMap[name]) || Sparkles;
}
