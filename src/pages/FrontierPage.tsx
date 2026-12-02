import { useState } from 'react';
import { ArrowUpRight, Award, BookOpen, Calendar, Compass, Globe, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NEWS_ENTRIES, type ArticleEntry } from '../data/senciumData';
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
    catLabel: '诺贝尔经济学奖 · 2026',
    date: '2026-10-12',
    deck: '解析 Robert E. Hall 与 Michael Woodford 的学术轨迹，从随机游走消费到新凯恩斯微观基础，并附诺奖颁奖词定量文本分析。',
  },
  {
    id: 'nobel-2025',
    slug: '2025-10-13-nobel-2025-growth-theory',
    title: '2025 诺贝尔经济学奖：经济增长理论',
    catLabel: '诺贝尔经济学奖 · 2025',
    date: '2025-10-13',
    deck: '阐释 Joel Mokyr（实用知识与制度基础）与 Philippe Aghion、Peter Howitt（熊彼特内生增长）对现代经济增长起飞的共同贡献。',
  },
  {
    id: 'nobel-2024',
    externalUrl: 'https://mp.weixin.qq.com/s/K88bAAcCKwY4k0D0Vq1F0Q',
    title: '2024 年诺贝尔经济学奖：制度的形成与繁荣（Acemoglu, Johnson, Robinson）',
    catLabel: '诺贝尔经济学奖 · 2024',
    date: '2024-10-14',
    deck: '深度解读殖民时期的“包容性制度”与“榨取性制度”如何造成“命运的逆转”，以及精英阻挠技术变革的政治经济学机制。',
  },
  {
    id: 'nobel-history-1969-2023',
    externalUrl: 'https://mp.weixin.qq.com/s/U1kWqcroXzP9-XTqYzdLBg',
    title: '历届诺贝尔经济科学奖获得者回顾（1969–2023）',
    catLabel: '诺贝尔经济学奖 · 历届汇编',
    date: '2024-09-22',
    deck: '整理 1969–2023 年历届诺贝尔经济科学奖得主与主要贡献清单，科普奖项设立渊源并结合科睿唯安引文桂冠奖脉络。',
  },
];

const CLARK_ITEMS: FrontierCardItem[] = [
  {
    id: 'clark-2026-straub',
    externalUrl: 'https://mp.weixin.qq.com/s/5YZg4zLPDiwgzVPlKW39Yw',
    title: '2026 年克拉克奖得主 Ludwig Straub：代理人异质性与宏观建模',
    catLabel: '克拉克奖 · 2026',
    date: '2026-04-07',
    deck: '介绍第 48 位克拉克奖得主哈佛大学 Ludwig Straub（2018 年 MIT 毕业，10 篇 Top 5 分布），梳理其将代理人异质性引入宏观模型的贡献。',
  },
  {
    id: 'clark-to-nobel',
    slug: '2026-04-02-clark-to-nobel-history',
    title: '经济学科史：从克拉克奖到诺贝尔经济学奖',
    catLabel: '克拉克奖 · 学科史',
    date: '2026-04-02',
    deck: '对 1969 年以来 99 位诺奖得主与 1947 年以来 47 位克拉克奖得主进行全量交叉分析：约 1/3 克奖得主平均间隔 21 年后获诺奖。',
  },
  {
    id: 'clark-2025-stantcheva',
    externalUrl: 'https://mp.weixin.qq.com/s/4iFXr78oiBMdragYMjegTg',
    title: '2025 年克拉克奖得主 Stefanie Stantcheva：动态最优税收与社会认知',
    catLabel: '克拉克奖 · 2025',
    date: '2025-04-22',
    deck: '梳理哈佛大学 Stefanie Stantcheva 在动态机制设计最优税制、税收与创新迁移以及大规模叙事调查实验方面的开创性研究。',
  },
];

const RES_TOUR_ITEMS: FrontierCardItem[] = [
  {
    id: 'res-tour-2026',
    externalUrl: 'https://mp.weixin.qq.com/s/6xD8DwIP5joeEqa363cm4Q',
    title: '2026 REStud European Tour：七位青年学者与代表作导览',
    catLabel: 'REStud Tour · 2026',
    date: '2026-04-16',
    deck: '约 2.4 万字长文梳理 2026 年赴诺丁汉、苏黎世与罗马巡讲的七位青年学者（Sydney Costantini、David Ritzwoller、Nick Wu、Zane Kashner、Vincent Rollet、Paula Donaldson、Andrew Koh）及其 Job Market Paper。',
  },
];

export function FrontierPage({ onOpenArticle }: FrontierPageProps) {
  const [tab, setTab] = useState<FrontierTab>('all');

  const jmpItems = NEWS_ENTRIES.filter((a: ArticleEntry) => a.category === 'jmp');

  const renderCardSection = (
    key: FrontierTab,
    label: string,
    Icon: typeof Calendar,
    subtitle: string,
    items: FrontierCardItem[],
  ) => (
    <section key={key} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#141413]/10 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-[#C96442] font-mono-tab text-[12px] uppercase tracking-wider">
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </div>
          <p className="text-[14.5px] text-[#575652]">{subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.map((item) => {
          const cardClass =
            'group text-left rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 p-6 sm:p-7 flex flex-col justify-between gap-5 hover:border-[#141413]/30 transition-all';
          const body = (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[12px] font-mono-tab">
                  <span className="text-[#C96442] font-medium">{item.catLabel}</span>
                  <span className="text-[#7A7872]">{item.date}</span>
                </div>
                <h2 className="font-editorial text-[20px] font-bold leading-snug group-hover:text-[#C96442] transition-colors">
                  {item.title}
                </h2>
                <p className="text-[14px] leading-[1.75] text-[#575652]">{item.deck}</p>
              </div>

              <div className="pt-3 border-t border-[#141413]/8 flex items-center justify-between text-[13px] font-medium text-[#141413]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#C96442]" /> 阅读全文
                </span>
                <span className="text-[#C96442] group-hover:translate-x-0.5 transition-transform">
                  {item.externalUrl ? <ArrowUpRight className="w-4 h-4" /> : '→'}
                </span>
              </div>
            </>
          );

          return item.slug ? (
            <Link
              key={item.id}
              to={`/notes/${encodeURIComponent(item.slug)}`}
              onMouseEnter={() => prefetchArchiveArticle(item.slug!)}
              className={cardClass}
            >
              {body}
            </Link>
          ) : (
            <a
              key={item.id}
              href={item.externalUrl}
              target="_blank"
              rel="noreferrer"
              className={cardClass}
            >
              {body}
            </a>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-16 pb-12 border-b border-[#141413]/10">
        <div className="max-w-3xl space-y-4">
          <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
            ECONOMIC FRONTIERS · ASSA · NOBEL · CLARK · RES TOUR · JMP
          </div>
          <h1 className="font-editorial text-[28px] sm:text-[38px] font-bold leading-[1.16] tracking-[-0.02em]">
            经济学前沿
          </h1>
          <p className="text-[16px] leading-[1.78] text-[#575652]">
            追踪 ASSA 年会、诺贝尔经济学奖、约翰·贝茨·克拉克奖、REStud European Tour 与名校就业市场论文（JMP）。
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { id: 'all', label: '全部前沿' },
            { id: 'assa', label: 'ASSA 年会' },
            { id: 'nobel', label: '诺贝尔经济学奖' },
            { id: 'clark', label: '克拉克奖' },
            { id: 'res', label: 'REStud Tour' },
            { id: 'jmp', label: '名校 JMP' },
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
        {(tab === 'all' || tab === 'assa') &&
          renderCardSection(
            'assa',
            'ASSA 年会',
            Calendar,
            '美国经济学会年会（ASSA）议程梳理与健康经济学专题论文导览',
            ASSA_ARCHIVE,
          )}

        {(tab === 'all' || tab === 'nobel') &&
          renderCardSection(
            'nobel',
            '诺贝尔经济学奖',
            Award,
            '2024–2026 年及历届诺贝尔经济学奖得主学术脉络与授奖词解读',
            NOBEL_ITEMS,
          )}

        {(tab === 'all' || tab === 'clark') &&
          renderCardSection(
            'clark',
            '克拉克奖',
            Compass,
            '2025–2026 年 John Bates Clark Medal 得主及从克奖到诺奖的学科史演变',
            CLARK_ITEMS,
          )}

        {(tab === 'all' || tab === 'res') &&
          renderCardSection(
            'res',
            'REStud Tour',
            Globe,
            'Review of Economic Studies European Tour 年度入选青年学者与研究方向概览',
            RES_TOUR_ITEMS,
          )}

        {(tab === 'all' || tab === 'jmp') && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#141413]/10 pb-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-[#C96442] font-mono-tab text-[12px] uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4" />
                  <span>名校 JMP 汇编</span>
                </div>
                <p className="text-[14.5px] text-[#575652]">
                  MIT、Harvard、Chicago、Princeton、Berkeley、Stanford 应届博士求职论文核心要点速览
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {jmpItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenArticle(item)}
                  className="group text-left rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 p-6 flex flex-col justify-between gap-4 hover:border-[#141413]/30 transition-colors cursor-pointer"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[12px] font-mono-tab">
                      <span className="text-[#C96442]">{item.catLabel}</span>
                      <span className="text-[#7A7872]">{item.date}</span>
                    </div>
                    <h3 className="font-editorial text-[19px] font-bold leading-snug group-hover:text-[#C96442] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.72] text-[#575652] line-clamp-3">{item.deck}</p>
                  </div>
                  <div className="pt-3 border-t border-[#141413]/8 text-[13px] font-medium text-[#141413]">
                    展开核心要点 →
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="rounded-2xl bg-[#141413] text-[#FAF9F5] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="font-mono-tab text-[12px] uppercase tracking-[0.16em] text-[#C96442]">
              CONTINUOUS TRACKING
            </div>
            <h3 className="font-editorial text-[24px] font-bold">每周同步追踪 NBER 与 Top 5 最新论文</h3>
            <p className="text-[14.5px] leading-relaxed text-[#FAF9F5]/75">
              日常工作论文与五大刊更新分别维护在独立的子站点中，点击直达最新一期。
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
export default FrontierPage;
