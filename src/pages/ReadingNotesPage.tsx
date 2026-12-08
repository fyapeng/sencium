import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, Clock, Search } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  fetchArchiveIndex,
  prefetchArchiveArticle,
  type ArchiveIndexItem,
} from '../utils/archiveCache';

const CATEGORIES = [
  '全部',
  '如此健康三十年',
  '论文精读',
  '理解现代经济学',
  '实证研究方法',
  '随想与书影',
] as const;

export function ReadingNotesPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [articles, setArticles] = useState<ArchiveIndexItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<string>('全部');
  const [activeYear, setActiveYear] = useState<string>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const slug = searchParams.get('article');
    if (slug) {
      navigate(`/blogs/${encodeURIComponent(slug)}`, { replace: true });
      return;
    }
    const catParam = searchParams.get('category');
    if (catParam && (CATEGORIES as readonly string[]).includes(catParam)) {
      setCategory(catParam);
    } else if (!catParam) {
      setCategory('全部');
    }
    const qParam = searchParams.get('q');
    if (qParam !== null) {
      setQuery(qParam);
    }
  }, [searchParams, navigate]);

  useEffect(() => {
    fetchArchiveIndex()
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const yearStats = useMemo(() => {
    const map = new Map<string, number>();
    for (const a of articles) {
      const yr = (a.date || '').slice(0, 4);
      if (yr) map.set(yr, (map.get(yr) || 0) + 1);
    }
    return [...map.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [articles]);

  const maxYearCount = useMemo(
    () => Math.max(1, ...yearStats.map(([, c]) => c)),
    [yearStats],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== '全部' && a.category !== category) return false;
      if (activeYear !== 'all' && !(a.date || '').startsWith(activeYear)) return false;
      if (q) {
        const hay = `${a.title} ${a.summary} ${a.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [articles, category, activeYear, query]);

  const showFeature = category === '全部' && activeYear === 'all' && !query.trim() && filtered.length > 0;
  const spotlight = showFeature
    ? filtered.find((a) => a.slug === SITE_CONFIG.currentIssue.slug) || filtered[0]
    : null;
  const remaining = spotlight ? filtered.filter((a) => a.slug !== spotlight.slug) : filtered;

  const featuredPair = showFeature ? remaining.slice(0, 2) : [];
  const timelineItems = showFeature ? remaining.slice(2) : remaining;

  const groupedByMonth = useMemo(() => {
    const groups = new Map<string, ArchiveIndexItem[]>();
    for (const item of timelineItems) {
      const ym = (item.date || '').slice(0, 7) || '归档';
      if (!groups.has(ym)) groups.set(ym, []);
      groups.get(ym)!.push(item);
    }
    return [...groups.entries()];
  }, [timelineItems]);

  return (
    <div className="bg-white text-[#1D1D1F]">
      {/* Header */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 pt-20 pb-10 sm:pt-24 border-b border-black/[0.06]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="font-display-en text-[19px] italic text-[#1F4E5F]">
              Sencium Essays
            </div>
            <h1 className="font-editorial text-[34px] sm:text-[46px] font-bold leading-[1.14] tracking-[-0.025em]">
              随笔
            </h1>
            <p className="text-[16.5px] leading-[1.8] text-[#515154]">
              收录研究长文、经典论文精读、计量方法笔记与日常阅读随想。
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#6E6E73] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              aria-label="检索随笔标题或关键词"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="检索标题或关键词…"
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#F5F5F7] border border-transparent text-[14px] text-[#1D1D1F] placeholder-[#6E6E73] focus:bg-white focus:border-[#1F4E5F] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Collection Segmented Bar */}
        <div className="mt-8">
          <div
            role="tablist"
            aria-label="随笔专题筛选"
            className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-[#F5F5F7]"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#1D1D1F] shadow-xs'
                      : 'text-[#515154] hover:text-[#1D1D1F]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Year Timeline Strip */}
        {yearStats.length > 0 && (
          <div className="mt-6 pt-5 border-t border-black/[0.06] flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveYear('all')}
              className={`font-mono-tab text-[12.5px] cursor-pointer transition-colors ${
                activeYear === 'all' ? 'text-[#1F4E5F] font-semibold' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              全部年份（{articles.length} 篇）
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {yearStats.map(([yr, count]) => {
                const isSelected = activeYear === yr;
                const widthPct = Math.max(18, Math.round((count / maxYearCount) * 100));
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setActiveYear(isSelected ? 'all' : yr)}
                    className={`text-left px-3 py-1.5 rounded-xl transition-colors cursor-pointer min-w-[84px] ${
                      isSelected
                        ? 'bg-[#1D1D1F] text-white'
                        : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#EBEBF0]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2 font-mono-tab">
                      <span className="text-[12.5px] font-bold">{yr}</span>
                      <span className={`text-[11px] ${isSelected ? 'text-[#7CB7C9]' : 'text-[#6E6E73]'}`}>
                        {count}
                      </span>
                    </div>
                    <div className={`mt-1 h-1 rounded-full overflow-hidden ${isSelected ? 'bg-white/20' : 'bg-black/[0.08]'}`}>
                      <div
                        className={`h-full rounded-full ${isSelected ? 'bg-[#7CB7C9]' : 'bg-[#1F4E5F]'}`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-14 space-y-16">
        {loading && (
          <div className="py-16 text-center text-[14px] text-[#6E6E73]">
            正在加载随笔目录…
          </div>
        )}

        {/* Spotlight Feature Essay + Editorial Pair */}
        {!loading && spotlight && (
          <section className="space-y-10">
            <Link
              to={`/blogs/${encodeURIComponent(spotlight.slug)}`}
              onMouseEnter={() => prefetchArchiveArticle(spotlight.slug)}
              className="group block rounded-[24px] bg-[#0B0C0E] text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center no-underline"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-4 text-[12.5px]">
                  <span className="text-[#7CB7C9] font-semibold">{spotlight.category}</span>
                  <span className="font-mono-tab text-white/55">{spotlight.date}</span>
                  <span className="font-mono-tab text-white/55 inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" /> 约 {spotlight.readingMinutes} 分钟
                  </span>
                </div>
                <h2 className="font-editorial text-[26px] sm:text-[34px] font-bold leading-[1.24] tracking-[-0.02em] group-hover:text-[#7CB7C9] transition-colors [text-wrap:balance]">
                  {spotlight.title}
                </h2>
                <p className="text-[15.5px] leading-[1.82] text-white/75 max-w-2xl">
                  {spotlight.summary}
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#1D1D1F] text-[13.5px] font-medium">
                    <span>阅读全文</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>

              {spotlight.slug === SITE_CONFIG.currentIssue.slug && (
                <div className="lg:col-span-5 rounded-xl overflow-hidden aspect-[1280/544] bg-[#14161A]">
                  <img
                    src={SITE_CONFIG.currentIssue.cover}
                    alt={spotlight.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                  />
                </div>
              )}
            </Link>

            {featuredPair.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                {featuredPair.map((art) => (
                  <Link
                    key={art.slug}
                    to={`/blogs/${encodeURIComponent(art.slug)}`}
                    onMouseEnter={() => prefetchArchiveArticle(art.slug)}
                    className="group py-6 border-t border-black/[0.08] flex flex-col justify-between gap-4 no-underline"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-[12.5px]">
                        <span className="text-[#1F4E5F] font-semibold">{art.category}</span>
                        <span className="font-mono-tab text-[#6E6E73]">{art.date}</span>
                      </div>
                      <h3 className="font-editorial text-[22px] font-bold leading-snug text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                        {art.title}
                      </h3>
                      <p className="text-[14px] leading-[1.78] text-[#515154] line-clamp-2">
                        {art.summary}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#1F4E5F]">
                      <span>阅读全文</span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Empty State */}
        {!loading && groupedByMonth.length === 0 && !spotlight && (
          <div className="py-16 text-center space-y-4">
            <p className="text-[15px] text-[#6E6E73]">
              当前筛选条件下没有匹配的文章。
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('全部');
                setActiveYear('all');
                setQuery('');
              }}
              className="press-scale inline-flex items-center px-4 py-2 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-[13px] font-medium hover:bg-[#EBEBF0] transition-colors cursor-pointer"
            >
              重置筛选条件
            </button>
          </div>
        )}

        {/* Timeline-Grouped Magazine Index List */}
        {!loading &&
          groupedByMonth.map(([ym, items]) => (
            <section key={ym} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-3 lg:sticky lg:top-20 space-y-1">
                <div className="font-mono-tab text-[18px] font-bold text-[#1D1D1F]">{ym}</div>
                <div className="font-mono-tab text-[12px] text-[#6E6E73]">{items.length} 篇</div>
              </div>

              <div className="lg:col-span-9 divide-y divide-black/[0.07] border-t border-b border-black/[0.07]">
                {items.map((art) => (
                  <Link
                    key={art.slug}
                    to={`/blogs/${encodeURIComponent(art.slug)}`}
                    onMouseEnter={() => prefetchArchiveArticle(art.slug)}
                    className="group py-6 px-3 -mx-3 rounded-xl flex items-center justify-between gap-4 hover:bg-[#F5F5F7]/70 transition-colors no-underline"
                  >
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-3 text-[12.5px]">
                        <span className="text-[#1F4E5F] font-semibold">{art.category}</span>
                        <span className="font-mono-tab text-[#6E6E73]">{art.date}</span>
                        <span className="font-mono-tab text-[#6E6E73]">约 {art.readingMinutes} 分钟</span>
                      </div>
                      <h3 className="font-editorial text-[19px] sm:text-[21px] font-bold leading-snug text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                        {art.title}
                      </h3>
                      <p className="text-[14px] leading-[1.75] text-[#515154] line-clamp-2">
                        {art.summary}
                      </p>
                    </div>

                    <ChevronRight
                      className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F] shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </section>
          ))}
      </div>
    </div>
  );
}

export default ReadingNotesPage;
