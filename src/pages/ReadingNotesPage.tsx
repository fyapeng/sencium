import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Calendar, Clock, Search } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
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
    ? filtered.find((a) => a.slug === '2026-11-29-health-economics-thirty-years') || filtered[0]
    : null;
  const remaining = spotlight ? filtered.filter((a) => a.slug !== spotlight.slug) : filtered;

  // Pick 2 editorial highlight cards when unfiltered, then timeline index for the rest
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
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* Header */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-16 pb-10 border-b border-[#141413]/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
              BLOGS &amp; MONOGRAPHS · 申椿随笔
            </div>
            <h1 className="font-editorial text-[30px] sm:text-[40px] font-bold leading-[1.16] tracking-[-0.02em]">
              随笔
            </h1>
            <p className="text-[16px] leading-[1.78] text-[#575652]">
              围绕《如此健康三十年》、论文精读、理解现代经济学、实证研究方法与阅读随想展开的深度写作归档。
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#7A7872] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="检索标题或关键词..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F0EFEA] border border-[#141413]/10 text-[13.5px] focus:outline-none focus:border-[#141413]/35"
            />
          </div>
        </div>

        {/* Collection Pills */}
        <div className="mt-7 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#141413] text-[#FAF9F5]'
                  : 'bg-[#F0EFEA] text-[#141413] hover:bg-[#E5E2D8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Timeline Distribution Bar */}
        {yearStats.length > 0 && (
          <div className="mt-7 rounded-2xl bg-[#F0EFEA] border border-[#141413]/8 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="inline-flex items-center gap-2 font-mono-tab text-[12px] text-[#575652]">
                <Calendar className="w-3.5 h-3.5 text-[#C96442]" />
                <span>时间轴分布</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveYear('all')}
                className={`font-mono-tab text-[12px] cursor-pointer ${
                  activeYear === 'all' ? 'text-[#C96442] font-semibold' : 'text-[#7A7872] hover:text-[#141413]'
                }`}
              >
                全部年份（{articles.length} 篇）
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {yearStats.map(([yr, count]) => {
                const isSelected = activeYear === yr;
                const widthPct = Math.max(14, Math.round((count / maxYearCount) * 100));
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setActiveYear(isSelected ? 'all' : yr)}
                    className={`text-left rounded-xl p-3 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#141413] text-[#FAF9F5] border-[#141413]'
                        : 'bg-[#FAF9F5] text-[#141413] border-[#141413]/8 hover:border-[#141413]/25'
                    }`}
                  >
                    <div className="flex items-baseline justify-between font-mono-tab">
                      <span className="text-[14px] font-bold">{yr}</span>
                      <span className={`text-[12px] ${isSelected ? 'text-[#E89578]' : 'text-[#7A7872]'}`}>
                        {count} 篇
                      </span>
                    </div>
                    <div className={`mt-2 h-1.5 rounded-full overflow-hidden ${isSelected ? 'bg-white/15' : 'bg-[#E5E2D8]'}`}>
                      <div className="h-full rounded-full bg-[#C96442]" style={{ width: `${widthPct}%` }} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-12 space-y-14">
        {loading && (
          <div className="py-16 text-center font-mono-tab text-[14px] text-[#7A7872]">
            正在加载随笔目录...
          </div>
        )}

        {/* Spotlight Feature Essay + Two Editorial Highlight Cards */}
        {!loading && spotlight && (
          <section className="space-y-6">
            <Link
              to={`/blogs/${encodeURIComponent(spotlight.slug)}`}
              onMouseEnter={() => prefetchArchiveArticle(spotlight.slug)}
              className="group block w-full text-left rounded-3xl bg-[#141413] text-[#FAF9F5] p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-8 hover:opacity-95 transition-opacity"
            >
              <div className="space-y-4 max-w-3xl">
                <div className="flex items-center gap-3 font-mono-tab text-[12px]">
                  <span className="text-[#E89578] uppercase tracking-wider">{spotlight.category}</span>
                  <span className="text-[#FAF9F5]/55">· {spotlight.date}</span>
                  <span className="text-[#FAF9F5]/55 inline-flex items-center gap-1">
                    · <Clock className="w-3 h-3" /> 约 {spotlight.readingMinutes} 分钟
                  </span>
                </div>
                <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold leading-snug group-hover:text-[#E89578] transition-colors">
                  {spotlight.title}
                </h2>
                <p className="text-[15px] leading-[1.82] text-[#FAF9F5]/78">{spotlight.summary}</p>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF9F5] text-[#141413] text-[13.5px] font-medium">
                  <BookOpen className="w-4 h-4" /> 阅读全文 →
                </span>
              </div>
            </Link>

            {featuredPair.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {featuredPair.map((art) => (
                  <Link
                    key={art.slug}
                    to={`/blogs/${encodeURIComponent(art.slug)}`}
                    onMouseEnter={() => prefetchArchiveArticle(art.slug)}
                    className="group rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 p-7 flex flex-col justify-between gap-4 hover:border-[#141413]/30 transition-colors"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between font-mono-tab text-[12px]">
                        <span className="text-[#C96442] font-medium">{art.category}</span>
                        <span className="text-[#7A7872]">{art.date}</span>
                      </div>
                      <h3 className="font-editorial text-[21px] font-bold leading-snug group-hover:text-[#C96442] transition-colors">
                        {art.title}
                      </h3>
                      <p className="text-[14px] leading-[1.75] text-[#575652] line-clamp-2">{art.summary}</p>
                    </div>
                    <div className="pt-3 border-t border-[#141413]/8 font-mono-tab text-[12.5px] font-medium text-[#141413] group-hover:text-[#C96442]">
                      阅读全文 →
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Timeline-Grouped Magazine Index List */}
        {!loading && groupedByMonth.length === 0 && !spotlight && (
          <div className="py-16 text-center text-[15px] text-[#7A7872]">
            没有找到匹配的随笔文章，请尝试更换筛选条件。
          </div>
        )}

        {!loading &&
          groupedByMonth.map(([ym, items]) => (
            <section key={ym} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-3 lg:sticky lg:top-24 space-y-1">
                <div className="font-mono-tab text-[18px] font-bold text-[#141413]">{ym}</div>
                <div className="font-mono-tab text-[12px] text-[#7A7872]">{items.length} 篇</div>
              </div>

              <div className="lg:col-span-9 divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10">
                {items.map((art) => (
                  <Link
                    key={art.slug}
                    to={`/blogs/${encodeURIComponent(art.slug)}`}
                    onMouseEnter={() => prefetchArchiveArticle(art.slug)}
                    className="group block py-6 px-2 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F0EFEA]/70 transition-colors"
                  >
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2.5 text-[12px] font-mono-tab">
                        <span className="text-[#C96442] font-medium">{art.category}</span>
                        <span className="text-[#7A7872]">· {art.date}</span>
                        <span className="text-[#7A7872]">· 约 {art.readingMinutes} 分钟</span>
                      </div>
                      <h3 className="font-editorial text-[19px] sm:text-[21px] font-bold leading-snug group-hover:text-[#C96442] transition-colors">
                        {art.title}
                      </h3>
                      <p className="text-[13.5px] leading-[1.72] text-[#575652] line-clamp-2">
                        {art.summary}
                      </p>
                    </div>

                    <div className="shrink-0 font-mono-tab text-[12.5px] font-medium text-[#141413] group-hover:text-[#C96442] transition-colors">
                      阅读全文 →
                    </div>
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
