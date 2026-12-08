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
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white/85 text-[11.5px] font-mono-tab opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
      >
        {copiedCode ? <Check className="w-3 h-3 text-[#7CB7C9]" aria-hidden="true" /> : <Copy className="w-3 h-3" aria-hidden="true" />}
        <span>{copiedCode ? '已复制' : '复制'}</span>
      </button>
      <pre className="bg-[#0F1115] text-[#F5F5F7] p-4 sm:p-5 rounded-2xl overflow-x-auto text-[13px] leading-[1.68]">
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

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setProgress(pct);

      if (toc.length > 0) {
        let current = toc[0].id;
        for (const h of toc) {
          const el = document.getElementById(h.id);
          if (el && el.getBoundingClientRect().top <= 112) {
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

  let renderHeadingIdx = 0;
  const nextHeadingId = () => {
    const item = toc[renderHeadingIdx];
    renderHeadingIdx += 1;
    return item?.id;
  };

  const showToc = toc.length >= 3;

  return (
    <div className="bg-white text-[#1D1D1F] min-h-screen">
      {/* Top Reading Progress Bar */}
      <div className="fixed top-14 left-0 right-0 h-[2px] z-30 bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#1F4E5F] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div
        className={`mx-auto px-6 sm:px-10 pt-10 pb-24 ${
          showToc ? 'max-w-[1240px]' : 'max-w-[820px]'
        }`}
      >
        {/* Top Utility Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-black/[0.08]">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#515154] hover:text-[#1D1D1F] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>返回随笔目录</span>
          </Link>

          <div className="flex items-center gap-2.5">
            {showToc && (
              <button
                type="button"
                onClick={() => setMobileTocOpen((v) => !v)}
                className="press-scale xl:hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#EBEBF0] text-[12.5px] font-medium cursor-pointer transition-colors"
              >
                <List className="w-3.5 h-3.5 text-[#1F4E5F]" aria-hidden="true" />
                <span>章节目录 ({toc.length})</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyLink}
              className="press-scale inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#EBEBF0] text-[12.5px] font-medium cursor-pointer transition-colors"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#1F4E5F]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#515154]" aria-hidden="true" />
              )}
              <span>{copied ? '已复制链接' : '复制文章链接'}</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Collapsible TOC */}
        {showToc && mobileTocOpen && (
          <nav
            aria-label="文章章节目录"
            className="xl:hidden mt-5 rounded-2xl bg-[#F5F5F7] p-5 max-h-80 overflow-y-auto space-y-1"
          >
            <div className="text-[12px] font-semibold text-[#1F4E5F] mb-2">
              章节目录
            </div>
            {toc.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => scrollToHeading(h.id)}
                className={`block w-full text-left py-1.5 text-[13.5px] leading-snug cursor-pointer ${
                  h.level === 3 ? 'pl-4 text-[#515154]' : 'font-medium text-[#1D1D1F]'
                } hover:text-[#1F4E5F] transition-colors`}
              >
                {h.text}
              </button>
            ))}
          </nav>
        )}

        {loading && (
          <div className="py-24 text-center text-[14px] text-[#6E6E73]">
            正在加载正文…
          </div>
        )}

        {error && (
          <div className="py-24 text-center space-y-3">
            <div className="text-[16px] font-semibold text-[#1F4E5F]">未找到该随笔</div>
            <div className="text-[13.5px] text-[#6E6E73]">{error}</div>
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
              <header className="space-y-4 pb-8 border-b border-black/[0.08]">
                <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#6E6E73]">
                  <Link
                    to={`/blogs?category=${encodeURIComponent(article.category)}`}
                    className="text-[#1F4E5F] font-semibold hover:underline underline-offset-4"
                  >
                    {article.category}
                  </Link>
                  <span className="font-mono-tab">{article.date}</span>
                  <span className="font-mono-tab inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" /> 约 {article.readingMinutes} 分钟
                  </span>
                </div>

                <h1 className="font-editorial text-[30px] sm:text-[38px] font-bold leading-[1.22] tracking-[-0.025em] text-[#1D1D1F] [text-wrap:balance]">
                  {article.title}
                </h1>

                {article.summary && (
                  <p className="text-[15.5px] leading-[1.82] text-[#515154] bg-[#F5F5F7] rounded-2xl p-5 sm:p-6">
                    {article.summary}
                  </p>
                )}
              </header>

              <div className="prose prose-stone max-w-[68ch] overflow-x-hidden text-[16.5px] leading-[1.9] text-[#262629] [&_.katex-display]:overflow-x-auto [&_.katex-display]:overflow-y-hidden [&_.katex-display]:py-2 [&_h2]:scroll-mt-20 [&_h2]:font-editorial [&_h2]:text-[23px] sm:[&_h2]:text-[25px] [&_h2]:font-bold [&_h2]:text-[#1D1D1F] [&_h2]:mt-12 [&_h2]:mb-4 [&_h3]:scroll-mt-20 [&_h3]:font-editorial [&_h3]:text-[18.5px] sm:[&_h3]:text-[20px] [&_h3]:font-bold [&_h3]:text-[#1D1D1F] [&_h3]:mt-8 [&_h3]:mb-3 [&_blockquote]:border-l-2 [&_blockquote]:border-[#1F4E5F] [&_blockquote]:pl-5 [&_blockquote]:py-0.5 [&_blockquote]:my-6 [&_blockquote]:text-[#515154] [&_img]:rounded-2xl [&_img]:my-7 [&_img]:mx-auto [&_img]:max-h-[540px] [&_table]:block [&_table]:overflow-x-auto [&_table]:w-full [&_table]:text-[14px] [&_th]:bg-[#F5F5F7] [&_th]:p-3 [&_td]:p-3 [&_td]:border-t [&_td]:border-black/[0.08] [&_a]:text-[#1F4E5F] [&_a]:underline [&_a]:underline-offset-4 [&_code]:font-mono-tab [&_code]:text-[13.5px] [&_code]:bg-[#F5F5F7] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_pre_code]:bg-transparent [&_pre_code]:p-0">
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
                  className="pt-10 mt-14 border-t border-black/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-8"
                >
                  {neighbors.prev ? (
                    <Link
                      to={`/blogs/${encodeURIComponent(neighbors.prev.slug)}`}
                      className="space-y-1.5 group no-underline"
                    >
                      <div className="inline-flex items-center gap-1 text-[12px] text-[#6E6E73]">
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>较新一篇</span>
                      </div>
                      <div className="font-editorial text-[17px] font-bold text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors line-clamp-2">
                        {neighbors.prev.title}
                      </div>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {neighbors.next && (
                    <Link
                      to={`/blogs/${encodeURIComponent(neighbors.next.slug)}`}
                      className="space-y-1.5 sm:text-right group no-underline"
                    >
                      <div className="inline-flex items-center sm:justify-end gap-1 text-[12px] text-[#6E6E73]">
                        <span>较早一篇</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                      <div className="font-editorial text-[17px] font-bold text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors line-clamp-2">
                        {neighbors.next.title}
                      </div>
                    </Link>
                  )}
                </nav>
              )}
            </article>

            {/* Desktop Sticky Table of Contents Sidebar */}
            {showToc && (
              <aside className="hidden xl:block xl:col-span-4 sticky top-20 pl-6 border-l border-black/[0.08] max-h-[calc(100vh-110px)] overflow-y-auto">
                <div className="text-[12px] font-semibold text-[#1F4E5F] mb-3">
                  章节目录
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
                            ? 'text-[#1F4E5F] font-semibold'
                            : 'text-[#515154] hover:text-[#1D1D1F]'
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
