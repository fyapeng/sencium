import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NEWS_ENTRIES, type ArticleEntry } from '../data/senciumData';

interface NewsPageProps {
  onOpenArticle: (entry: ArticleEntry) => void;
}

export function NewsPage({ onOpenArticle }: NewsPageProps) {
  const [cat, setCat] = useState<'all' | ArticleEntry['category']>('all');
  const [query, setQuery] = useState('');

  const lead = NEWS_ENTRIES[1]; // 《如此健康三十年》

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NEWS_ENTRIES.filter((item) => {
      const catOk = cat === 'all' || item.category === cat;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.deck.toLowerCase().includes(q) ||
        item.catLabel.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [cat, query]);

  return (
    <div className="bg-[#FAF9F5] text-[#141413] min-h-screen">
      {/* Header & Lead Highlight */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-16 pb-16 border-b border-[#141413]/10">
        <div className="max-w-2xl mb-10 space-y-3">
          <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
            NEWSROOM &amp; STATUS
          </div>
          <h1 className="font-editorial text-[28px] sm:text-[36px] [text-wrap:balance] font-bold tracking-[-0.02em]">
            新闻与近期动态
          </h1>
          <p className="text-[16px] leading-[1.75] text-[#575652]">
            近期发布的学科综述、名校 Job Market Papers 季报、NBER 会议纪要，以及申椿与个人研究进度的阶段性记录。
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenArticle(lead)}
          className="w-full text-left rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-[#C96442] transition-colors cursor-pointer group"
        >
          <div className="lg:col-span-8 space-y-3">
            <div className="font-mono-tab text-[12px] tracking-[0.14em] uppercase text-[#C96442]">
              HEADLINE · {lead.date} · {lead.author}
            </div>
            <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold leading-snug group-hover:text-[#C96442] transition-colors">
              {lead.title}
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#575652]">{lead.summary}</p>
          </div>
          <div className="lg:col-span-4 lg:text-right space-y-2">
            <div className="font-editorial text-[34px] font-bold">{lead.reads.toLocaleString()}</div>
            <div className="font-mono-tab text-[12px] text-[#7A7872]">
              次阅读 · {lead.shares} 次转发
            </div>
            <div className="inline-flex items-center gap-1 text-[13px] font-medium text-[#C96442] pt-2">
              阅读要点摘要 <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </button>
      </section>

      {/* Filter & Chronological Feed */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#141413]/15">
          <div className="flex flex-wrap gap-2 text-[13px]">
            {[
              { key: 'all', label: '全部' },
              { key: 'jmp', label: '名校 JMP' },
              { key: 'nber', label: 'NBER & 奖项' },
              { key: 'methods', label: '方法与综述' },
              { key: 'project', label: '项目发布' },
              { key: 'status', label: '近期状态' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setCat(tab.key as typeof cat)}
                className={`px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                  cat === tab.key
                    ? 'bg-[#141413] text-[#FAF9F5]'
                    : 'bg-[#F0EFEA] text-[#575652] hover:text-[#141413]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索学校、NBER、ASSA..."
            className="w-full md:w-64 bg-transparent border-b border-[#141413]/25 focus:border-[#141413] py-1.5 text-[14px] focus:outline-none"
          />
        </div>

        <div className="divide-y divide-[#141413]/10">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenArticle(item)}
              className="w-full text-left py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-[#F0EFEA]/65 px-2 transition-colors cursor-pointer group"
            >
              <div className="md:col-span-2 font-mono-tab text-[13px] text-[#7A7872]">{item.date}</div>
              <div className="md:col-span-2 text-[13px] text-[#C96442] font-medium">{item.catLabel}</div>
              <div className="md:col-span-6 space-y-1">
                <div className="font-editorial text-[18px] font-bold group-hover:text-[#C96442] transition-colors">
                  {item.title}
                </div>
                <p className="text-[14px] text-[#575652]">{item.deck}</p>
              </div>
              <div className="md:col-span-2 md:text-right font-mono-tab text-[13px] text-[#7A7872]">
                {item.reads.toLocaleString()} 阅读 ↗
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
