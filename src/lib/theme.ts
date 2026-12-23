/**
 * 极简主题 store：以 <html> 上的 .light class 为唯一事实来源。
 * ThemeToggle 与命令面板通过 useSyncExternalStore 订阅，无需各自维护 state。
 */

const listeners = new Set<() => void>();

/** 客户端快照：当前是否为浅色主题 */
export function isLightTheme(): boolean {
  return document.documentElement.classList.contains("light");
}

export function subscribeTheme(callback: () => void): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function notify(): void {
  for (const cb of listeners) cb();
}

export function setLightTheme(next: boolean): void {
  document.documentElement.classList.toggle("light", next);
  try {
    window.localStorage.setItem("nexus:theme", next ? "light" : "dark");
  } catch {
    /* ignore */
  }
  notify();
}

export function toggleTheme(): void {
  setLightTheme(!isLightTheme());
}
