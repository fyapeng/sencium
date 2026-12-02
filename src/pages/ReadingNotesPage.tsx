import { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { READING_NOTES } from '../data/senciumData';
import CROSS_SITE_ARTICLES from '../data/crossSiteArticles.json';

type BlogFilter = 'all' | 'wechat' | 'health' | 'methods' | 'life' | 'notes';

interface CrossArticle {
  slug: string;
  title: string;
  date: string;
  summary: string;
  siteKey: string;
  siteTitle: string;
  url: string;
}

function cleanSummary(raw: string): string {
  return raw.replace(/^\/article-assets\/[^\s]+\s*"[^"]*"\s*/, '').trim();
}

export function ReadingNotesPage() {
  const [filter, setFilter] = useState<BlogFilter>('all');
  const [query, setQuery] = useState('');

  const themeRouteMap: Record<string, string> = {
    生活: '/sheng',
    衰老: '/lao',
    病痛: '/bing',
    死亡: '/si',
  };

  const crossArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (CROSS_SITE_ARTICLES as CrossArticle[])
      .filter((a) => {
        if (filter === 'notes') return false;
        if (filter === 'health' && a.siteKey !== 'bing') return false;
        if (filter === 'methods' && a.siteKey !== 'methods') return false;
        if (filter === 'life' && !['sheng', 'lao', 'si'].includes(a.siteKey)) return false;
        if (q) {
          const hay = `${a.title} ${a.summary} ${a.siteTitle}`.toLowerCase();
          return hay.includes(q);
        }
        return true;
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }, [filter, query]);

  const notes = useMemo(() => {
    if (filter !== 'all' && filter !== 'notes') return [];
    const q = query.trim().toLowerCase();
    return READING_NOTES.filter((n) => {
      if (!q) return true;
      return `${n.title} ${n.bookOrTopic} ${n.summary}`.toLowerCase().includes(q);
    });
  }, [filter, query]);

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-16 pb-12 border-b border-[#141413]/10">
        <div className="max-w-3xl space-y-4">
          <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
            BLOG · WECHAT ARCHIVE &amp; READING NOTES
          </div>
          <h1 className="font-editorial text-[28px] sm:text-[38px] [text-wrap:balance] font-bold leading-[1.16] tracking-[-0.02em]">
            博客与阅读札记
          </h1>
          <p className="text-[16px] leading-[1.78] text-[#575652]">
            将过往微信公众号长文归档与跨学科阅读札记统一集中于此，支持按主题筛选与关键词检索；各独立子站则专注呈现结构化的学科内容与交互工具。
          </p>
        </div>

        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: '全部文稿与札记' },
              { id: 'wechat', label: '公众号文稿' },
              { id: 'health', label: '健康与医疗' },
              { id: 'methods', label: '实证与计量' },
              { id: 'life', label: '生活·衰老·死亡' },
              { id: 'notes', label: '阅读札记' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as BlogFilter)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#141413] text-[#FAF9F5]'
                    : 'bg-[#F0EFEA] text-[#141413] hover:bg-[#E5E2D8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#7A7872] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="检索标题、主题或书目..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F0EFEA] border border-[#141413]/10 text-[13.5px] focus:outline-none focus:border-[#141413]/35"
            />
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-14 space-y-14">
        {crossArticles.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-baseline justify-between border-b border-[#141413]/10 pb-3">
              <h2 className="font-editorial text-[22px] font-bold">公众号文稿归档</h2>
              <span className="font-mono-tab text-[12px] text-[#7A7872]">
                {crossArticles.length} 篇
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {crossArticles.map((art) => (
                <a
                  key={`${art.siteKey}-${art.slug}`}
                  href={art.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 p-6 flex flex-col justify-between gap-4 hover:border-[#141413]/30 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11.5px] font-mono-tab">
                      <span className="text-[#C96442]">{art.siteTitle}</span>
                      <span className="text-[#7A7872]">{art.date || '归档'}</span>
                    </div>
                    <h3 className="font-editorial text-[18px] font-bold leading-snug group-hover:text-[#C96442] transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.72] text-[#575652] line-clamp-3">
                      {cleanSummary(art.summary)}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#141413]/8 flex items-center justify-between text-[12.5px] font-medium text-[#141413]">
                    <span>阅读全文</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {notes.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-baseline justify-between border-b border-[#141413]/10 pb-3">
              <h2 className="font-editorial text-[22px] font-bold">书目与临床阅读札记</h2>
              <span className="font-mono-tab text-[12px] text-[#7A7872]">{notes.length} 篇</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {notes.map((note) => (
                <article
                  key={note.id}
                  className="rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 p-7 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 text-[12px]">
                      <span className="font-mono-tab uppercase tracking-[0.14em] text-[#C96442]">
                        {note.catLabel}
                      </span>
                      <span className="font-mono-tab text-[#7A7872]">{note.date}</span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-editorial text-[22px] sm:text-[24px] font-bold leading-snug">
                        {note.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-[13px] text-[#7A7872]">
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                        <span>{note.bookOrTopic}</span>
                      </div>
                    </div>

                    <p className="text-[14.5px] leading-[1.82] text-[#575652]">{note.summary}</p>

                    <ul className="space-y-1.5 pt-2 border-t border-[#141413]/8">
                      {note.highlights.map((h) => (
                        <li key={h} className="text-[13.5px] text-[#3F3E3B] leading-[1.68] flex gap-2">
                          <span className="text-[#C96442]">·</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#141413]/8">
                    <Link
                      to={themeRouteMap[note.themeTag] || '/'}
                      className="px-2.5 py-0.5 rounded-full bg-white text-[12px] text-[#575652] hover:text-[#141413] border border-[#141413]/8"
                    >
                      {note.themeTag}
                    </Link>
                    <Link
                      to={themeRouteMap[note.themeTag] || '/research'}
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[#C96442] hover:underline"
                    >
                      前往对应主题 <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
