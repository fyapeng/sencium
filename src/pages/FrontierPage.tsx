import { useState } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { JMP_ENTRIES, type ArticleEntry } from '../data/senciumData';
import { prefetchArchiveArticle } from '../utils/archiveCache';

interface FrontierPageProps {
  onOpenArticle: (entry: ArticleEntry) => void;
}

type FrontierTab = 'all' | 'assa' | 'nobel' | 'clark' | 'res' | 'jmp';

interface FrontierCardItem {
  id: string;
  slug?: string;
  externalUrl?: string;
  title: string;
  catLabel: string;
  date: string;
  deck: string;
}

const ASSA_ARCHIVE: FrontierCardItem[] = [
  {
    id: 'assa-2027',
    slug: '2026-12-01-assa-2027-healthecon-56-papers',
    title: 'ASSA 2027 健康经济学核心论文导览（56 篇）',
    catLabel: 'ASSA 2027',
    date: '2026-12-01',
    deck: '梳理 ASSA 2027 会议日程中七大主题、56 篇核心健康经济学论文，涵盖医疗 AI、老龄照护、医保支付与医生行为。',
  },
  {
    id: 'assa-2026',
    slug: '2026-01-11-assa-2026-healthecon',
    title: '2026 ASSA 健康经济学论文简介',
    catLabel: 'ASSA 2026',
    date: '2026-01-11',
    deck: '系统梳理 2026 年美国经济学会年会（ASSA）健康经济学专题日程与代表性工作论文。',
  },
];

const NOBEL_ITEMS: FrontierCardItem[] = [
  {
    id: 'nobel-2026',
    slug: '2026-10-12-nobel-2026-microfoundations',
    title: '2026 诺贝尔经济学奖：宏观经济稳定的微观基础',
    catLabel: '2026 诺贝尔经济学奖',
    date: '2026-10-12',
    deck: '解析 Robert E. Hall 与 Michael Woodford 的学术轨迹，从随机游走消费到新凯恩斯微观基础，并附诺奖颁奖词定量文本分析。',
  },
  {
    id: 'nobel-2025',
    slug: '2025-10-13-nobel-2025-growth-theory',
    title: '2025 诺贝尔经济学奖：经济增长理论',
    catLabel: '2025 诺贝尔经济学奖',
    date: '2025-10-13',
    deck: '阐释 Joel Mokyr（实用知识与制度基础）与 Philippe Aghion、Peter Howitt（熊彼特内生增长）对现代经济增长起飞的共同贡献。',
  },
  {
    id: 'nobel-2024',
    externalUrl: 'https://mp.weixin.qq.com/s/K88bAAcCKwY4k0D0Vq1F0Q',
    title: '2024 年诺贝尔经济学奖：制度的形成与繁荣（Acemoglu, Johnson, Robinson）',
    catLabel: '2024 诺贝尔经济学奖',
    date: '2024-10-14',
    deck: '深度解读殖民时期的“包容性制度”与“榨取性制度”如何造成“命运的逆转”，以及精英阻挠技术变革的政治经济学机制。',
  },
  {
    id: 'nobel-history-1969-2023',
    externalUrl: 'https://mp.weixin.qq.com/s/U1kWqcroXzP9-XTqYzdLBg',
    title: '历届诺贝尔经济科学奖获得者回顾（1969–2023）',
    catLabel: '诺贝尔经济学奖汇编',
    date: '2024-09-22',
    deck: '整理 1969–2023 年历届诺贝尔经济科学奖得主与主要贡献清单，科普奖项设立渊源并结合科睿唯安引文桂冠奖脉络。',
  },
];

const CLARK_ITEMS: FrontierCardItem[] = [
  {
    id: 'clark-2026-straub',
    externalUrl: 'https://mp.weixin.qq.com/s/5YZg4zLPDiwgzVPlKW39Yw',
    title: '2026 年克拉克奖得主 Ludwig Straub：代理人异质性与宏观建模',
    catLabel: '2026 克拉克奖',
    date: '2026-04-07',
    deck: '介绍第 48 位克拉克奖得主哈佛大学 Ludwig Straub（2018 年 MIT 毕业，10 篇 Top 5 分布），梳理其将代理人异质性引入宏观模型的贡献。',
  },
  {
    id: 'clark-to-nobel',
    slug: '2026-04-02-clark-to-nobel-history',
    title: '经济学科史：从克拉克奖到诺贝尔经济学奖',
    catLabel: '克拉克奖学科史',
    date: '2026-04-02',
    deck: '对 1969 年以来 99 位诺奖得主与 1947 年以来 47 位克拉克奖得主进行全量交叉分析：约 1/3 克奖得主平均间隔 21 年后获诺奖。',
  },
  {
    id: 'clark-2025-stantcheva',
    externalUrl: 'https://mp.weixin.qq.com/s/4iFXr78oiBMdragYMjegTg',
    title: '2025 年克拉克奖得主 Stefanie Stantcheva：动态最优税收与社会认知',
    catLabel: '2025 克拉克奖',
    date: '2025-04-22',
    deck: '梳理哈佛大学 Stefanie Stantcheva 在动态机制设计最优税制、税收与创新迁移以及大规模叙事调查实验方面的开创性研究。',
  },
];

const RES_TOUR_ITEMS: FrontierCardItem[] = [
  {
    id: 'res-tour-2026',
    externalUrl: 'https://mp.weixin.qq.com/s/6xD8DwIP5joeEqa363cm4Q',
    title: '2026 REStud European Tour：七位青年学者与代表作导览',
    catLabel: '2026 REStud Tour',
    date: '2026-04-16',
    deck: '约 2.4 万字长文梳理 2026 年赴诺丁汉、苏黎世与罗马巡讲的七位青年学者（Sydney Costantini、David Ritzwoller、Nick Wu、Zane Kashner、Vincent Rollet、Paula Donaldson、Andrew Koh）及其 Job Market Paper。',
  },
];

export function FrontierPage({ onOpenArticle }: FrontierPageProps) {
  const [tab, setTab] = useState<FrontierTab>('all');

  const jmpItems = JMP_ENTRIES;

  const renderEditorialSection = (
    key: FrontierTab,
    label: string,
    subtitle: string,
    items: FrontierCardItem[],
  ) => (
    <section key={key} className="space-y-6">
      <div className="space-y-1.5">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
          {label}
        </h2>
        <p className="text-[15px] text-[#515154]">{subtitle}</p>
      </div>

      <div className="divide-y divide-black/[0.08] border-t border-b border-black/[0.08]">
        {items.map((item) => {
          const rowInner = (
            <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline group hover:bg-[#F5F5F7]/70 px-3 -mx-3 rounded-xl transition-colors">
              <div className="md:col-span-2 font-mono-tab text-[13px] text-[#6E6E73]">
                {item.date}
              </div>
              <div className="md:col-span-2 text-[13px] font-semibold text-[#1F4E5F]">
                {item.catLabel}
              </div>
              <div className="md:col-span-7 space-y-1.5">
                <h3 className="font-editorial text-[20px] font-bold leading-snug text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.78] text-[#515154]">{item.deck}</p>
              </div>
              <div className="hidden md:flex md:col-span-1 justify-end text-[#6E6E73] group-hover:text-[#1F4E5F] transition-colors">
                {item.externalUrl ? (
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                )}
              </div>
            </div>
          );

          return item.slug ? (
            <Link
              key={item.id}
              to={`/blogs/${encodeURIComponent(item.slug)}`}
              onMouseEnter={() => prefetchArchiveArticle(item.slug!)}
              className="block no-underline"
            >
              {rowInner}
            </Link>
          ) : (
            <a
              key={item.id}
              href={item.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="block no-underline"
            >
              {rowInner}
            </a>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="bg-white text-[#1D1D1F]">
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 pt-20 pb-12 sm:pt-24 border-b border-black/[0.06]">
        <div className="max-w-3xl space-y-4">
          <div className="font-display-en text-[19px] italic text-[#1F4E5F]">
            Sencium Frontier
          </div>
          <h1 className="font-editorial text-[34px] sm:text-[46px] font-bold leading-[1.14] tracking-[-0.025em] [text-wrap:balance]">
            经济学前沿
          </h1>
          <p className="text-[16.5px] leading-[1.82] text-[#515154]">
            集中收录重要经济学学术会议、奖项评述与北美名校博士就业市场论文（JMP）。
          </p>
        </div>

        {/* Apple Segmented Filter Bar */}
        <div className="mt-8">
          <div
            role="tablist"
            aria-label="经济学前沿分类筛选"
            className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-[#F5F5F7]"
          >
            {[
              { id: 'all', label: '全部前沿' },
              { id: 'assa', label: 'ASSA 年会' },
              { id: 'nobel', label: '诺贝尔经济学奖' },
              { id: 'clark', label: '克拉克奖' },
              { id: 'res', label: 'REStud Tour' },
              { id: 'jmp', label: '名校 JMP' },
            ].map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id as FrontierTab)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#1D1D1F] shadow-xs'
                      : 'text-[#515154] hover:text-[#1D1D1F]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16 space-y-20">
        {(tab === 'all' || tab === 'assa') &&
          renderEditorialSection(
            'assa',
            'ASSA 年会',
            '美国经济学会年会日程与健康经济学专题论文导览',
            ASSA_ARCHIVE,
          )}

        {(tab === 'all' || tab === 'nobel') &&
          renderEditorialSection(
            'nobel',
            '诺贝尔经济学奖',
            '得主学术脉络与授奖词背景解读',
            NOBEL_ITEMS,
          )}

        {(tab === 'all' || tab === 'clark') &&
          renderEditorialSection(
            'clark',
            '克拉克奖',
            '四十岁以下经济学奖得主评述，以及从克奖到诺奖的学科史线索',
            CLARK_ITEMS,
          )}

        {(tab === 'all' || tab === 'res') &&
          renderEditorialSection(
            'res',
            'REStud Tour',
            'REStud 欧洲巡讲年度入选青年学者与代表作导览',
            RES_TOUR_ITEMS,
          )}

        {(tab === 'all' || tab === 'jmp') && (
          <section className="space-y-6">
            <div className="space-y-1.5">
              <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                名校 JMP 汇编
              </h2>
              <p className="text-[15px] text-[#515154]">
                点击任一学校卡片，可查看该系应届求职博士生的研究方向与代表作要点
              </p>
            </div>

            <div className="rounded-[24px] bg-[#F5F5F7] p-5 sm:p-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {jmpItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenArticle(item)}
                  className="group text-left rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] p-6 flex flex-col justify-between gap-4 transition-shadow duration-200 cursor-pointer"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[12px] font-mono-tab">
                      <span className="text-[#1F4E5F] font-semibold">{item.catLabel}</span>
                      <span className="text-[#6E6E73]">{item.date}</span>
                    </div>
                    <h3 className="font-editorial text-[19px] font-bold leading-snug text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.75] text-[#515154] line-clamp-3">{item.deck}</p>
                  </div>
                  <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-[13px] font-medium text-[#1F4E5F]">
                    <span>展开核心要点</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Closing Continuous Tracking Banner */}
        <section className="rounded-[24px] bg-[#0B0C0E] text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-[-0.02em]">
              每周直达 NBER 与五大刊最新论文
            </h3>
            <p className="text-[15px] leading-relaxed text-white/72">
              最新一期工作论文与顶刊导读每周更新，可直接前往对应专栏浏览。
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://nber.sencium.org/"
              target="_blank"
              rel="noreferrer"
              className="press-scale inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#1D1D1F] text-[13.5px] font-medium hover:bg-[#F5F5F7] transition-colors"
            >
              <span>NBER 每周论文</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="https://top5papers.sencium.org/"
              target="_blank"
              rel="noreferrer"
              className="press-scale inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/12 border border-white/20 text-white text-[13.5px] font-medium hover:bg-white/20 transition-colors"
            >
              <span>五大刊最新论文</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

export default FrontierPage;
