# 星枢 Nexus · 配置驱动的应用门户

一个页面，汇聚所有你常用的应用与服务。所有展示内容均由 `src/config` 驱动 —— **新增或修改应用，只需要编辑一个配置文件**。

## 快速开始

```bash
npm install
npm run dev        # 开发模式 → http://localhost:3000
npm run build      # 生产构建（全部静态预渲染）
```

## 如何添加 / 修改应用

编辑 [`src/config/portal.tsx`](src/config/portal.tsx)：

```ts
export const apps: AppItem[] = [
  {
    id: "myapp",                    // 唯一 ID
    name: "我的应用",               // 名称
    description: "一句话描述",       // 描述
    url: "https://example.com",     // 跳转地址（也支持站内路径）
    category: "dev",                // 分类 id，对应下方 categories
    tags: ["标签", "检索词"],        // 可选：影响搜索
    icon: "表",                     // 可选：emoji 或图片 URL，不填则用首字母渐变徽标
    color: "#38bdf8",               // 可选：主题色，影响图标渐变与卡片光晕
    badge: { label: "新", tone: "violet" }, // 可选：角标
    featured: true,                 // 可选：推荐权重
  },
];
```

分类在同一个文件的 `categories` 中定义，图标名映射见 `src/components/icons.tsx`；站点名称、标语、页脚同样在该文件中配置。

## 功能

- **全局命令面板**：`⌘K` / `Ctrl+K` 呼出，模糊搜索、方向键选择、回车直达
- **实时搜索与分类过滤**：名称 / 标签 / 描述全匹配
- **收藏置顶**：星标收藏，`localStorage` 持久化
- **深浅色主题**：默认深色，切换即时生效并防闪烁
- **网格 / 列表双视图**、滚动显现动画、卡片鼠标光效、应用跑马灯
- 完全静态预渲染（Next.js 16 + Cache Components），部署即用

## 目录结构

```
src/
├── app/                 # 布局、页面、全局样式（设计令牌都在 globals.css）
├── components/          # UI 组件（背景、导航、Hero、卡片、命令面板……）
├── config/              # ★ 唯一数据源：站点、分类、应用全部在此配置
├── lib/                 # 工具函数、主题与收藏的轻量 store
```
