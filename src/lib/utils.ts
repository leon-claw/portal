/** 拼接 className 的小工具 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** 从 URL 中提取域名用于展示 */
export function hostnameOf(url: string): string {
  try {
    const { hostname } = new URL(url, "http://placeholder.local");
    return hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/**
 * 简单的相关性打分：名称命中 > 标签命中 > 描述命中
 * 返回 -1 表示不匹配。
 */
export function matchScore(
  query: string,
  fields: { name: string; tags?: string[]; description?: string; category?: string },
): number {
  const q = query.trim().toLowerCase();
  if (!q) return 0;
  const name = fields.name.toLowerCase();
  if (name.startsWith(q)) return 100;
  if (name.includes(q)) return 80;
  if (fields.tags?.some((t) => t.toLowerCase().includes(q))) return 60;
  if (fields.category?.toLowerCase().includes(q)) return 40;
  if (fields.description?.toLowerCase().includes(q)) return 20;
  return -1;
}

/** localStorage 读写的安全封装（SSR / 隐私模式下不抛错） */
export function safeStorageGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeStorageSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}
