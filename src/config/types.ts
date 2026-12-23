/**
 * 门户配置的数据结构定义。
 * 所有展示内容均来自 src/config，修改配置即可改变整个站点。
 */

export type BadgeTone = "blue" | "green" | "amber" | "pink" | "violet" | "red";

export interface AppBadge {
  /** 徽标文字，例如「新」「热门」 */
  label: string;
  /** 徽标色调 */
  tone?: BadgeTone;
}

export interface Category {
  /** 唯一标识，应用的 category 字段对应此 id */
  id: string;
  /** 显示名称 */
  name: string;
  /** 分类图标名，见 src/components/icons.tsx 的映射表 */
  icon: string;
  /** 分类主题色（可选） */
  color?: string;
}

export interface AppItem {
  /** 唯一标识（用于收藏持久化） */
  id: string;
  /** 应用名称 */
  name: string;
  /** 一句话描述 */
  description: string;
  /** 跳转地址：外部链接或站内路径 */
  url: string;
  /** 所属分类 id */
  category: string;
  /** 标签（用于搜索与展示） */
  tags?: string[];
  /** 图标：支持 emoji 或图片 URL；不填则用名称首字母生成渐变徽标 */
  icon?: string;
  /** 主题色（hex），用于生成图标渐变、卡片光晕 */
  color?: string;
  /** 可选徽标 */
  badge?: AppBadge;
  /** 是否推荐（影响排序与展示权重） */
  featured?: boolean;
}

export interface FooterLink {
  label: string;
  url: string;
}

export interface SiteConfig {
  /** 站点名称 */
  name: string;
  /** 站点描述（用于 meta 与页脚） */
  description: string;
  /** 导航栏与页脚的标识字符（支持 emoji） */
  logo: string;
  /** 英文代号，用于视觉装饰 */
  codeName: string;
  hero: {
    /** 顶部小徽章文字 */
    badge: string;
    /** 主标题（keywords 中的词会被渐变高亮） */
    title: string;
    /** 主标题中需要渐变高亮的词 */
    highlight: string;
    /** 副标题 */
    subtitle: string;
  };
  footer: {
    links: FooterLink[];
    copyright: string;
  };
}
