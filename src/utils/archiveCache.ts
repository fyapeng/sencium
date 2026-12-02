export interface ArchiveIndexItem {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  readingMinutes: number;
}

export interface ArchiveArticle extends ArchiveIndexItem {
  content: string;
}

const memoryIndexCache: { data: ArchiveIndexItem[] | null } = { data: null };
const memoryArticleCache = new Map<string, ArchiveArticle>();
const SESSION_PREFIX = 'sencium_archive_v1_';

export async function fetchArchiveIndex(): Promise<ArchiveIndexItem[]> {
  if (memoryIndexCache.data) return memoryIndexCache.data;
  try {
    const cached = sessionStorage.getItem(`${SESSION_PREFIX}index`);
    if (cached) {
      const parsed = JSON.parse(cached) as ArchiveIndexItem[];
      memoryIndexCache.data = parsed;
      return parsed;
    }
  } catch {
    // ignore storage errors
  }

  const res = await fetch('/archive/index.json');
  if (!res.ok) throw new Error(`Failed to load archive index (${res.status})`);
  const data = (await res.json()) as ArchiveIndexItem[];
  memoryIndexCache.data = data;
  try {
    sessionStorage.setItem(`${SESSION_PREFIX}index`, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
  return data;
}

export async function fetchArchiveArticle(slug: string): Promise<ArchiveArticle> {
  const mem = memoryArticleCache.get(slug);
  if (mem) return mem;

  try {
    const cached = sessionStorage.getItem(`${SESSION_PREFIX}art_${slug}`);
    if (cached) {
      const parsed = JSON.parse(cached) as ArchiveArticle;
      memoryArticleCache.set(slug, parsed);
      return parsed;
    }
  } catch {
    // ignore storage errors
  }

  const res = await fetch(`/archive/articles/${encodeURIComponent(slug)}.json`);
  if (!res.ok) throw new Error(`Article not found: ${slug}`);
  const article = (await res.json()) as ArchiveArticle;
  memoryArticleCache.set(slug, article);
  try {
    sessionStorage.setItem(`${SESSION_PREFIX}art_${slug}`, JSON.stringify(article));
  } catch {
    // ignore quota errors
  }
  return article;
}

export function prefetchArchiveArticle(slug: string): void {
  if (memoryArticleCache.has(slug)) return;
  fetchArchiveArticle(slug).catch(() => {});
}
