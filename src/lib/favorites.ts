/**
 * 极简收藏 store：localStorage 持久化 + 事件通知。
 * 通过 useSyncExternalStore 订阅，服务端快照恒为空数组，避免水合不一致。
 */

const KEY = "nexus:favs";
const EVENT = "nexus:favs-change";

const EMPTY: string[] = [];
let cache: string[] | null = null;

function read(): string[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

/** 客户端快照（带缓存，保证引用稳定） */
export function getFavorites(): string[] {
  if (cache === null) cache = read();
  return cache;
}

/** 服务端快照 */
export function serverFavorites(): string[] {
  return EMPTY;
}

export function subscribeFavorites(callback: () => void): () => void {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function toggleFavorite(id: string): void {
  const current = getFavorites();
  const next = current.includes(id)
    ? current.filter((x) => x !== id)
    : [...current, id];
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(EVENT));
}
