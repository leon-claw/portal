import type { AppItem, SiteConfig, Category } from "./types";

/**
 * ──────────────────────────────────────────────────────────────
 *  门户唯一配置源
 *  新增 / 修改应用时，只需要编辑本文件，界面会自动跟随变化。
 * ──────────────────────────────────────────────────────────────
 */

export const site: SiteConfig = {
  name: "星枢",
  codeName: "NEXUS",
  logo: "✦",
  description: "配置驱动的应用门户 —— 一个页面，汇聚所有你常用的应用与服务。",
  hero: {
    badge: "我的应用门户",
    title: "一个页面，汇聚你的整个数字世界",
    highlight: "整个数字世界",
    subtitle:
      "星枢把散落各处的应用、工具与服务收拢进一张优雅的首页。搜索、分类、收藏，一切触手可及。",
  },
  footer: {
    links: [
      { label: "GitHub", url: "https://github.com/leon-claw" },
      { label: "博客", url: "https://jianghong.site" },
    ],
    copyright: "星枢 Nexus · 为效率而生",
  },
};

export const categories: Category[] = [
  { id: "site", name: "我的站点", icon: "globe", color: "#38bdf8" },
  { id: "tools", name: "效率工具", icon: "sparkles", color: "#a78bfa" },
  { id: "life", name: "生活娱乐", icon: "palette", color: "#fb7185" },
];

export const apps: AppItem[] = [
  // ── 我的站点（公网） ────────────────────────────────────────
  {
    id: "blog",
    name: "六稜 · 博客",
    description: "Leon 的个人博客，技术笔记与长文随笔。",
    url: "https://jianghong.site",
    category: "site",
    tags: ["博客", "blog", "文章", "笔记"],
    icon: "✍️",
    color: "#38bdf8",
    badge: { label: "主站", tone: "blue" },
    featured: true,
  },
  {
    id: "flights",
    name: "机票猎手 · Ticket Hunter",
    description: "广州↔沈阳春运多机场空铁联运决策台，含机票价格监听与买点分析。",
    url: "https://web.jianghong.site/app/flights/",
    category: "tools",
    tags: ["机票", "春运", "12306", "价格监控", "空铁联运"],
    icon: "✈️",
    color: "#0ea5e9",
    badge: { label: "监控", tone: "green" },
    featured: true,
  },
  {
    id: "summarizeit",
    name: "SummarizeIt · 视频精读",
    description: "粘贴 YouTube / B站链接或导入本地视频，生成带时间戳逐字稿，左右联动阅读并支持中文字幕翻译。",
    url: "https://web.jianghong.site/app/summarize",
    category: "tools",
    tags: ["视频", "字幕", "逐字稿", "翻译", "总结", "youtube", "bilibili"],
    icon: "🎬",
    color: "#f43f5e",
    badge: { label: "NEW", tone: "green" },
    featured: true,
  },
  {
    id: "todotree",
    name: "TodoTree · 树状待办",
    description: "树形结构的任务管理，父子任务与标签一目了然，数据存浏览器本地。",
    url: "https://todo-matrix.jianghong.site",
    category: "tools",
    tags: ["待办", "todo", "任务", "清单", "树状"],
    icon: "🌳",
    color: "#34d399",
  },
  {
    id: "auto-dev-fe",
    name: "auto-dev-fe 文档",
    description: "多 Agent 通用的前端自动化开发套件：CLI、MCP Server 与 Skills 文档站。",
    url: "https://web.jianghong.site/app/auto-dev-fe/",
    category: "tools",
    tags: ["文档", "ADF", "CLI", "MCP", "知识库"],
    icon: "🧭",
    color: "#8b5cf6",
  },
  {
    id: "lets-eat",
    name: "今天吃什么",
    description: "选择困难症的救星，随机转盘决定今天吃啥。",
    url: "https://lets-eat.jianghong.site",
    category: "life",
    tags: ["美食", "随机", "转盘", "吃饭"],
    icon: "🍜",
    color: "#f59e0b",
    featured: true,
  },
  {
    id: "mcdonald",
    name: "麦当劳传说",
    description: "互动小游戏，边吃边玩。",
    url: "https://1024.jianghong.site",
    category: "life",
    tags: ["游戏", "麦当劳", "小游戏"],
    icon: "🍔",
    color: "#ef4444",
  },
  {
    id: "poster",
    name: "智能海报",
    description: "一键生成香港保险宣传海报，运营物料自动排版。",
    url: "https://poster.jianghong.site",
    category: "tools",
    tags: ["海报", "海报生成", "运营", "保险", "设计"],
    icon: "🎨",
    color: "#c026d3",
  },
  {
    id: "dashboard",
    name: "部署控制台",
    description: "手动触发项目部署、查看构建历史。",
    url: "https://web.jianghong.site/_webhook/dashboard",
    category: "tools",
    tags: ["部署", "webhook", "控制台", "CI"],
    icon: "🚀",
    color: "#6366f1",
    badge: { label: "需登录", tone: "amber" },
  },

  // ── 不对外展示（已隐藏） ──────────────────────────────────
  // 内网应用：mynews (192.168.0.122:8096)、gitea (192.168.0.122:8930)
  // 敏感服务：Vaultwarden 密码库、Authelia 认证中心
  // 以上条目从公网门户移除 —— 公网入口不应暴露内部拓扑与敏感系统。
];
