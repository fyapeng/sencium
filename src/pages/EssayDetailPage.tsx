import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, Copy, List } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { setPageMeta } from '../utils/pageMeta';
import {
  fetchArchiveArticle,
  fetchArchiveIndex,
  type ArchiveArticle,
  type ArchiveIndexItem,
} from '../utils/archiveCache';

interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

function slugifyHeading(text: string, idx: number): string {
  const clean = text
    .replace(/[*_`~[\]()]/g, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\p{L}\p{N}_-]/gu, '');
  return clean ? `sec-${idx}-${clean.slice(0, 32)}` : `sec-${idx}`;
}

function normalizeBodyAndExtractToc(rawContent: string): {
  normalized: string;
  toc: TocHeading[];
} {
  // Demote standalone body `# Heading` outside fenced code blocks to `## Heading`
  // so `<h1>` is strictly reserved for the article title, and extract H2/H3 for TOC.
  const toc: TocHeading[] = [];
  let inFence = false;
  let headingCounter = 0;

  const lines = rawContent.split('\n').map((line) => {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return line;
    }
    if (inFence) return line;

    const h1Match = line.match(/^#\s+(.+)$/);
    if (h1Match) {
      const text = h1Match[1].trim();
      const id = slugifyHeading(text, headingCounter++);
      toc.push({ id, text: text.replace(/[*_`]/g, ''), level: 2 });
      return `## ${text}`;
    }

    const hMatch = line.match(/^(#{2,3})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length as 2 | 3;
      const text = hMatch[2].trim();
      const id = slugifyHeading(text, headingCounter++);
      toc.push({ id, text: text.replace(/[*_`]/g, ''), level });
    }
    return line;
  });

  return { normalized: lines.join('\n'), toc };
}

function flattenNodeText(children: ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(flattenNodeText).join('');
  if (children && typeof children === 'object' && 'props' in children) {
    return flattenNodeText((children as { props?: { children?: ReactNode } }).props?.children);
  }
  return '';
}

function CodeBlock({ children }: { children?: ReactNode }) {
  const [copiedCode, setCopiedCode] = useState(false);
  const rawText = flattenNodeText(children).replace(/\n$/, '');

  const copyCode = () => {
    navigator.clipboard?.writeText(rawText).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1600);
  };

  return (
    <div className="relative group my-6">
      <button
        type="button"
        onClick={copyCode}
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-[#FAF9F5]/85 text-[11.5px] font-mono-tab opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
      >
        {copiedCode ? <Check className="w-3 h-3 text-[#A7D7B8]" /> : <Copy className="w-3 h-3" />}
        <span>{copiedCode ? '已复制' : '复制'}</span>
      </button>
      <pre className="bg-[#141413] text-[#FAF9F5] p-4 sm:p-5 rounded-2xl overflow-x-auto text-[13px] leading-[1.68]">
        {children}
      </pre>
    </div>
  );
}

export function EssayDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<ArchiveArticle | null>(null);
  const [allIndex, setAllIndex] = useState<ArchiveIndexItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    fetchArchiveIndex().then(setAllIndex).catch(() => {});
  }, []);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setMobileTocOpen(false);
    fetchArchiveArticle(slug)
      .then((data) => {
        if (!cancelled) {
          setArticle(data);
          setPageMeta(window.location.pathname, data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : '文章加载失败');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const { normalized, toc } = useMemo(() => {
    if (!article) return { normalized: '', toc: [] as TocHeading[] };
    return normalizeBodyAndExtractToc(article.content);
  }, [article]);

  // Reading progress & active heading spy
  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setProgress(pct);

      if (toc.length > 0) {
        let current = toc[0].id;
        for (const h of toc) {
          const el = document.getElementById(h.id);
          if (el && el.getBoundingClientRect().top <= 128) {
            current = h.id;
          }
        }
        setActiveId(current);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [toc]);

  const neighbors = useMemo(() => {
    if (!slug || allIndex.length === 0) return { prev: null, next: null };
    const idx = allIndex.findIndex((a) => a.slug === slug);
    if (idx === -1) return { prev: null, next: null };
    return {
      prev: idx > 0 ? allIndex[idx - 1] : null,
      next: idx < allIndex.length - 1 ? allIndex[idx + 1] : null,
    };
  }, [slug, allIndex]);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
      setMobileTocOpen(false);
    }
  };

  // Map heading text + order back to deterministic toc IDs during render
  let renderHeadingIdx = 0;
  const nextHeadingId = () => {
    const item = toc[renderHeadingIdx];
    renderHeadingIdx += 1;
    return item?.id;
  };

  const showToc = toc.length >= 3;

  return (
    <div className="bg-[#FAF9F5] text-[#141413] min-h-screen">
      {/* Top Reading Progress Bar */}
      <div className="fixed top-[72px] left-0 right-0 h-[2px] z-30 bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#C96442] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div
        className={`mx-auto px-6 sm:px-10 pt-10 pb-24 ${
          showToc ? 'max-w-[1240px]' : 'max-w-[840px]'
        }`}
      >
        {/* Top Utility Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#141413]/10">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#575652] hover:text-[#141413] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> 返回随笔目录
          </Link>

          <div className="flex items-center gap-2.5">
            {showToc && (
              <button
                type="button"
                onClick={() => setMobileTocOpen((v) => !v)}
                className="xl:hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F0EFEA] hover:bg-[#E5E2D8] text-[12px] font-medium cursor-pointer"
              >
                <List className="w-3.5 h-3.5 text-[#C96442]" />
                <span>章节目录 ({toc.length})</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F0EFEA] hover:bg-[#E5E2D8] text-[12px] font-medium cursor-pointer transition-colors"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#4E6B58]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copied ? '已复制链接' : '复制文章链接'}</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Collapsible TOC */}
        {showToc && mobileTocOpen && (
          <nav
            aria-label="文章章节目录"
            className="xl:hidden mt-5 rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 p-5 max-h-80 overflow-y-auto space-y-1.5"
          >
            <div className="font-mono-tab text-[11px] uppercase tracking-wider text-[#C96442] mb-2">
              CONTENTS · 章节跳转
            </div>
            {toc.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => scrollToHeading(h.id)}
                className={`block w-full text-left py-1 text-[13px] leading-snug cursor-pointer ${
                  h.level === 3 ? 'pl-4 text-[#575652]' : 'font-medium text-[#141413]'
                } hover:text-[#C96442]`}
              >
                {h.text}
              </button>
            ))}
          </nav>
        )}

        {loading && (
          <div className="py-24 text-center font-mono-tab text-[14px] text-[#7A7872]">
            正在加载正文...
          </div>
        )}

        {error && (
          <div className="py-24 text-center space-y-3">
            <div className="text-[16px] font-semibold text-[#C96442]">未找到该随笔</div>
            <div className="text-[13.5px] text-[#7A7872]">{error}</div>
          </div>
        )}

        {!loading && !error && article && (
          <div
            className={`pt-10 ${
              showToc ? 'grid grid-cols-1 xl:grid-cols-12 gap-12 items-start' : ''
            }`}
          >
            {/* Main Monograph Column */}
            <article className={`${showToc ? 'xl:col-span-8' : ''} min-w-0 space-y-8`}>
              <header className="space-y-4 pb-8 border-b border-[#141413]/10">
                <div className="flex flex-wrap items-center gap-3 text-[12px] font-mono-tab text-[#7A7872]">
                  <Link
                    to={`/blogs?category=${encodeURIComponent(article.category)}`}
                    className="text-[#C96442] font-semibold hover:underline"
                  >
                    {article.category}
                  </Link>
                  <span>· {article.date}</span>
                  <span className="inline-flex items-center gap-1">
                    · <Clock className="w-3.5 h-3.5" /> 约 {article.readingMinutes} 分钟
                  </span>
                </div>

                <h1 className="font-editorial text-[28px] sm:text-[36px] font-bold leading-[1.24] tracking-[-0.02em] [text-wrap:balance]">
                  {article.title}
                </h1>

                {article.summary && (
                  <p className="text-[15px] leading-[1.82] text-[#575652] bg-[#F0EFEA] rounded-2xl p-5 border border-[#141413]/8">
                    {article.summary}
                  </p>
                )}
              </header>

              <div className="prose prose-stone max-w-none overflow-x-hidden text-[16px] leading-[1.92] text-[#2A2927] [&_.katex-display]:overflow-x-auto [&_.katex-display]:overflow-y-hidden [&_.katex-display]:py-2 [&_h2]:scroll-mt-24 [&_h2]:font-editorial [&_h2]:text-[22px] sm:[&_h2]:text-[24px] [&_h2]:font-bold [&_h2]:mt-11 [&_h2]:mb-4 [&_h3]:scroll-mt-24 [&_h3]:font-editorial [&_h3]:text-[18px] sm:[&_h3]:text-[19px] [&_h3]:font-bold [&_h3]:mt-8 [&_h3]:mb-3 [&_blockquote]:border-l-2 [&_blockquote]:border-[#C96442] [&_blockquote]:pl-4 [&_blockquote]:py-1.5 [&_blockquote]:my-5 [&_blockquote]:text-[#575652] [&_blockquote]:bg-[#F0EFEA]/60 [&_blockquote]:rounded-r-xl [&_img]:rounded-2xl [&_img]:my-6 [&_img]:mx-auto [&_img]:max-h-[540px] [&_table]:block [&_table]:overflow-x-auto [&_table]:w-full [&_table]:text-[14px] [&_th]:bg-[#F0EFEA] [&_th]:p-2.5 [&_td]:p-2.5 [&_td]:border-t [&_td]:border-[#141413]/10 [&_a]:text-[#C96442] [&_a]:underline [&_code]:font-mono-tab [&_code]:text-[13.5px] [&_code]:bg-[#F0EFEA] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_pre_code]:bg-transparent [&_pre_code]:p-0">
                <Markdown
                  remarkPlugins={[remarkGfm, remarkMath]}
                  rehypePlugins={[rehypeKatex]}
                  components={{
                    h2: ({ node: _node, children, ...props }) => {
                      const id = nextHeadingId();
                      return (
                        <h2 id={id} {...props}>
                          {children}
                        </h2>
                      );
                    },
                    h3: ({ node: _node, children, ...props }) => {
                      const id = nextHeadingId();
                      return (
                        <h3 id={id} {...props}>
                          {children}
                        </h3>
                      );
                    },
                    pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
                    img: ({ node: _node, ...props }) => (
                      <img loading="lazy" decoding="async" {...props} />
                    ),
                  }}
                >
                  {normalized}
                </Markdown>
              </div>

              {/* Prev / Next Essay Navigation */}
              {(neighbors.prev || neighbors.next) && (
                <nav
                  aria-label="上下篇随笔导航"
                  className="pt-10 mt-12 border-t border-[#141413]/12 grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {neighbors.prev ? (
                    <Link
                      to={`/blogs/${encodeURIComponent(neighbors.prev.slug)}`}
                      className="rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 hover:border-[#C96442] p-5 space-y-1.5 transition-colors group"
                    >
                      <div className="inline-flex items-center gap-1 font-mono-tab text-[11.5px] text-[#7A7872]">
                        <ArrowLeft className="w-3.5 h-3.5" /> 较新一篇
                      </div>
                      <div className="font-editorial text-[16px] font-bold group-hover:text-[#C96442] line-clamp-2">
                        {neighbors.prev.title}
                      </div>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {neighbors.next && (
                    <Link
                      to={`/blogs/${encodeURIComponent(neighbors.next.slug)}`}
                      className="rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 hover:border-[#C96442] p-5 space-y-1.5 sm:text-right transition-colors group"
                    >
                      <div className="inline-flex items-center sm:justify-end gap-1 font-mono-tab text-[11.5px] text-[#7A7872]">
                        较早一篇 <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                      <div className="font-editorial text-[16px] font-bold group-hover:text-[#C96442] line-clamp-2">
                        {neighbors.next.title}
                      </div>
                    </Link>
                  )}
                </nav>
              )}
            </article>

            {/* Desktop Sticky Table of Contents Sidebar */}
            {showToc && (
              <aside className="hidden xl:block xl:col-span-4 sticky top-24 pl-6 border-l border-[#141413]/10 max-h-[calc(100vh-120px)] overflow-y-auto">
                <div className="font-mono-tab text-[11px] tracking-[0.18em] uppercase text-[#C96442] mb-3">
                  ON THIS PAGE · 章节目录
                </div>
                <nav aria-label="桌面章节目录" className="space-y-1">
                  {toc.map((h) => {
                    const isActive = activeId === h.id;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => scrollToHeading(h.id)}
                        className={`block w-full text-left py-1.5 text-[13px] leading-snug transition-colors cursor-pointer ${
                          h.level === 3 ? 'pl-4 text-[12.5px]' : 'font-medium'
                        } ${
                          isActive
                            ? 'text-[#C96442] font-semibold'
                            : 'text-[#575652] hover:text-[#141413]'
                        }`}
                      >
                        {h.text}
                      </button>
                    );
                  })}
                </nav>
              </aside>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default EssayDetailPage;
