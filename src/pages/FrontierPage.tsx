import { useState } from 'react';
import { ArrowUpRight, Award, Calendar, Compass, GraduationCap } from 'lucide-react';
import { NEWS_ENTRIES, type ArticleEntry } from '../data/senciumData';
import CROSS_SITE_ARTICLES from '../data/crossSiteArticles.json';

interface FrontierPageProps {
  onOpenArticle: (entry: ArticleEntry) => void;
}

type FrontierTab = 'all' | 'jmp' | 'nobel' | 'clark' | 'assa';

const CLARK_MEDAL_ENTRIES: ArticleEntry[] = [
  {
    id: 'clark-medal-overview',
    title: '约翰·贝茨·克拉克奖（John Bates Clark Medal）：青年经济学家风向标',
    category: 'nber',
    catLabel: '克拉克奖专题',
    date: '2026-04-15',
    reads: 0,
    shares: 0,
    author: '申椿整理',
    deck: '梳理近年克拉克奖得主的研究谱系：从市场设计、不平等测度、家庭经济学到实证方法论前沿。',
    summary:
      '克拉克奖每年授予一位在美国大学工作的 40 岁以下杰出经济学家，常被视为诺贝尔经济学奖的前哨。本专题围绕近十年得主（如 Stefanie Stantcheva、Gabriel Zucman、Emi Nakamura、Melissa Dell 等）的代表作与研究范式展开整理。',
    points: [
      '税收、社会流动性与大规模叙事调查实验（Stantcheva）',
      '全球财富不平等与跨国避税测度（Zucman）',
      '非结构化历史文献与深度学习文本抽取（Dell）',
      '宏观价格粘性与自然实验识别（Nakamura）',
    ],
    externalUrl: 'https://top5papers.sencium.org/',
  },
];

export function FrontierPage({ onOpenArticle }: FrontierPageProps) {
  const [tab, setTab] = useState<FrontierTab>('all');

  const jmpItems = NEWS_ENTRIES.filter((a: ArticleEntry) => a.category === 'jmp');
  const nobelItems = NEWS_ENTRIES.filter((a: ArticleEntry) => a.id === 'nobel-2026');
  const assaCross = (CROSS_SITE_ARTICLES as Array<{
    slug: string;
    title: string;
    date: string;
    summary: string;
    siteKey: string;
    siteTitle: string;
    url: string;
  }>).filter((a) => /ASSA/i.test(a.title));

  const assaEntries: ArticleEntry[] = assaCross.map((a) => ({
    id: a.slug,
    title: a.title,
    category: 'nber',
    catLabel: 'ASSA 年会',
    date: a.date || '2026-12-01',
    reads: 0,
    shares: 0,
    author: '申椿 Sencium',
    deck: a.summary.replace(/^\/article-assets\/[^\s]+\s*"[^"]*"\s*/, ''),
    summary: a.summary.replace(/^\/article-assets\/[^\s]+\s*"[^"]*"\s*/, ''),
    points: [
      '覆盖医疗 AI、老龄照护、医保支付与医生行为等核心议题',
      '已修复正文引用与作者换行排版，可点击直达完整导览原文',
    ],
    externalUrl: a.url,
  }));

  const sections = [
    {
      key: 'assa' as const,
      label: 'ASSA 年会',
      icon: Calendar,
      subtitle: '美国经济学会年会（ASSA）议程梳理与健康经济学专题论文导览',
      items: assaEntries,
    },
    {
      key: 'jmp' as const,
      label: '名校 JMP',
      icon: GraduationCap,
      subtitle: 'MIT、Harvard、Chicago、Princeton、Berkeley、Stanford 应届博士求职论文精选',
      items: jmpItems,
    },
    {
      key: 'nobel' as const,
      label: '诺贝尔经济学奖',
      icon: Award,
      subtitle: '获奖者学术脉络、代表作精读与历届颁奖词定量文本分析',
      items: nobelItems,
    },
    {
      key: 'clark' as const,
      label: '克拉克奖',
      icon: Compass,
      subtitle: 'John Bates Clark Medal 得主谱系与青年经济学前沿范式',
      items: CLARK_MEDAL_ENTRIES,
    },
  ];

  const visibleSections = tab === 'all' ? sections : sections.filter((s) => s.key === tab);

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-16 pb-12 border-b border-[#141413]/10">
        <div className="max-w-3xl space-y-4">
          <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
            ECONOMIC FRONTIERS · JMP · NOBEL · CLARK · ASSA
          </div>
          <h1 className="font-editorial text-[28px] sm:text-[38px] font-bold leading-[1.16] tracking-[-0.02em]">
            经济学前沿
          </h1>
          <p className="text-[16px] leading-[1.78] text-[#575652]">
            集中收录名校就业市场论文（JMP）、诺贝尔经济学奖、约翰·贝茨·克拉克奖与 ASSA 年会专题导览，作为独立的前沿追踪频道。
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { id: 'all', label: '全部前沿' },
            { id: 'assa', label: 'ASSA 年会' },
            { id: 'jmp', label: '名校 JMP' },
            { id: 'nobel', label: '诺贝尔经济学奖' },
            { id: 'clark', label: '克拉克奖' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as FrontierTab)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-[#141413] text-[#FAF9F5]'
                  : 'bg-[#F0EFEA] text-[#141413] hover:bg-[#E5E2D8]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-14 space-y-16">
        {visibleSections.map((sec) => {
          const Icon = sec.icon;
          return (
            <section key={sec.key} className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#141413]/10 pb-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-[#C96442] font-mono-tab text-[12px] uppercase tracking-wider">
                    <Icon className="w-4 h-4" />
                    <span>{sec.label}</span>
                  </div>
                  <p className="text-[14.5px] text-[#575652]">{sec.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {sec.items.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 p-6 flex flex-col justify-between gap-5 hover:border-[#141413]/25 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[12px] font-mono-tab">
                        <span className="text-[#C96442]">{item.catLabel}</span>
                        <span className="text-[#7A7872]">{item.date}</span>
                      </div>
                      <h2 className="font-editorial text-[20px] font-bold leading-snug">
                        {item.title}
                      </h2>
                      <p className="text-[14px] leading-[1.75] text-[#575652] line-clamp-3">
                        {item.deck}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#141413]/8 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(item)}
                        className="text-[13px] font-medium text-[#141413] hover:text-[#C96442] transition-colors cursor-pointer"
                      >
                        查看要点摘要 →
                      </button>
                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#C96442] hover:underline"
                        >
                          完整原文 <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        <section className="rounded-2xl bg-[#141413] text-[#FAF9F5] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="font-mono-tab text-[12px] uppercase tracking-[0.16em] text-[#C96442]">
              CONTINUOUS TRACKING
            </div>
            <h3 className="font-editorial text-[24px] font-bold">每周同步追踪 NBER 与 Top 5 最新论文</h3>
            <p className="text-[14.5px] leading-relaxed text-[#FAF9F5]/75">
              除年度会议与奖项专题外，日常工作论文与五大刊更新分别维护在独立的子站点中，点击直达最新一期。
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://nber.sencium.org/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FAF9F5] text-[#141413] text-[13px] font-medium hover:opacity-90"
            >
              NBER Weekly <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://top5papers.sencium.org/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/25 text-[#FAF9F5] text-[13px] font-medium hover:bg-white/10"
            >
              Top 5 Papers <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
