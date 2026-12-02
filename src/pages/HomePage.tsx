import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ChunBreezeCanvas } from '../components/ChunBreezeCanvas';
import {
  LIFE_PILLARS,
  NEWS_ENTRIES,
  RESEARCH_PRODUCTS,
  type ArticleEntry,
} from '../data/senciumData';

interface HomePageProps {
  onOpenArticle: (entry: ArticleEntry) => void;
}

export function HomePage({ onOpenArticle }: HomePageProps) {
  const [activeLifeIdx, setActiveLifeIdx] = useState(0);
  const [activeBookIdx, setActiveBookIdx] = useState(0);

  const activeBook = RESEARCH_PRODUCTS[activeBookIdx];
  const topNews = NEWS_ENTRIES.slice(0, 4);

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* 1. Full-Bleed Atmospheric Hero — WebGL breeze & dappled sunlight over dark tree shadow */}
      <section className="relative min-h-[82vh] lg:min-h-[calc(100vh-74px)] flex items-end overflow-hidden bg-[#101214]">
        <ChunBreezeCanvas
          src="/images/hero-chun-tree.jpg"
          alt="微风中的大椿树影"
          className="absolute inset-0 w-full h-full"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,16,19,0.22) 0%, rgba(14,16,19,0.28) 42%, rgba(14,16,19,0.72) 78%, rgba(14,16,19,0.90) 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 pb-16 sm:pb-24 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div className="font-display-en text-[14px] sm:text-[15px] tracking-[0.26em] uppercase text-[#FAF9F5]/75">
              SENCIUM · 申椿
            </div>

            <h1 className="font-editorial text-[clamp(22px,4vw,54px)] font-bold leading-[1.2] tracking-[-0.015em] text-[#FAF9F5] sm:whitespace-nowrap">
              椿，一种生长迅速而无用的树木。
            </h1>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                to="/sheng"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF9F5] text-[#141413] text-[14px] font-medium hover:bg-[#EAE6DC] transition-colors"
              >
                进入生老病死 <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/research"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-[#FAF9F5] text-[14px] font-medium hover:bg-white/10 transition-colors"
              >
                经济学研究与开放教材
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Interactive Horizontal Accordion: 生 · 老 · 病 · 死 */}
      <section className="max-w-[1340px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="font-mono-tab text-[11px] tracking-[0.2em] uppercase text-[#C96442]">
              LIFE &amp; LETTERS · 生 · 老 · 病 · 死
            </div>
            <h2 className="font-editorial text-[26px] sm:text-[34px] font-bold tracking-[-0.02em] mt-2">
              生活 · 衰老 · 病痛 · 死亡
            </h2>
          </div>
          <p className="text-[15px] text-[#575652] max-w-md leading-[1.7]">
            不以学科画地为牢，把关于生命境遇的公共事实、人文阅读与岁月随笔放进四座彼此映照的展厅。
          </p>
        </div>

        {/* Desktop Interactive Accordion Columns */}
        <div className="hidden lg:flex h-[540px] gap-3">
          {LIFE_PILLARS.map((pillar, idx) => {
            const expanded = activeLifeIdx === idx;
            return (
              <motion.div
                key={pillar.key}
                layout
                onMouseEnter={() => setActiveLifeIdx(idx)}
                onClick={() => setActiveLifeIdx(idx)}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between p-7 transition-[flex] ${
                  expanded ? 'flex-[2.6]' : 'flex-1'
                }`}
              >
                <img
                  src={pillar.image}
                  alt={pillar.char}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                    expanded ? 'scale-105' : 'scale-100 brightness-75'
                  }`}
                />
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: expanded
                      ? 'linear-gradient(180deg, rgba(11,15,20,0.18) 0%, rgba(11,15,20,0.78) 100%)'
                      : 'linear-gradient(180deg, rgba(11,15,20,0.35) 0%, rgba(11,15,20,0.75) 100%)',
                  }}
                />

                <div className="relative z-10 flex items-center justify-between text-[#FAF9F5]">
                  <span className="font-mono-tab text-[11px] tracking-[0.16em] opacity-80">
                    {pillar.en}
                  </span>
                </div>

                <div className="relative z-10 text-[#FAF9F5] space-y-4">
                  <div className="font-art text-[34px] sm:text-[38px] leading-none">
                    {pillar.word.prefix && (
                      <span className="text-[20px] opacity-65 font-editorial mr-0.5">{pillar.word.prefix}</span>
                    )}
                    <span className="font-bold">{pillar.word.bold}</span>
                    {pillar.word.suffix && (
                      <span className="text-[20px] opacity-65 font-editorial ml-0.5">{pillar.word.suffix}</span>
                    )}
                  </div>

                  {expanded ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28 }}
                      className="space-y-4"
                    >
                      <div>
                        <h3 className="font-editorial text-[24px] font-bold leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="text-[14px] text-[#FAF9F5]/82 mt-1.5 leading-relaxed max-w-md">
                          {pillar.subtitle}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {pillar.subs.map((s) => (
                          <span
                            key={s}
                            className="text-[12px] px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[#FAF9F5]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      <div>
                        <Link
                          to={pillar.to}
                          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#FAF9F5] underline underline-offset-4 decoration-[#C96442]"
                        >
                          进入「{pillar.word.prefix}{pillar.word.bold}{pillar.word.suffix}」频道 <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </motion.div>
                  ) : (
                    <p className="text-[13px] text-[#FAF9F5]/75 line-clamp-2">{pillar.title}</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / Tablet Stack */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
          {LIFE_PILLARS.map((pillar) => (
            <Link
              key={pillar.key}
              to={pillar.to}
              className="relative h-80 rounded-2xl overflow-hidden flex flex-col justify-end p-6 group"
            >
              <img
                src={pillar.image}
                alt={pillar.char}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,15,20,0.15) 0%, rgba(11,15,20,0.82) 100%)',
                }}
              />
              <div className="relative z-10 text-[#FAF9F5] space-y-2">
                <div className="font-art text-[36px] leading-none">
                  {pillar.word.prefix && (
                    <span className="text-[22px] opacity-65 font-editorial mr-0.5">{pillar.word.prefix}</span>
                  )}
                  <span className="font-bold">{pillar.word.bold}</span>
                  {pillar.word.suffix && (
                    <span className="text-[22px] opacity-65 font-editorial ml-0.5">{pillar.word.suffix}</span>
                  )}
                </div>
                <div className="font-editorial text-[20px] font-bold">{pillar.title}</div>
                <div className="text-[13px] text-[#FAF9F5]/80">{pillar.subtitle}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Matte Obsidian Showcase: 经济学研究 (Real Book Covers & Subdomains) */}
      <section className="bg-[#0B0F14] text-[#EDECE7] py-20 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
                ECONOMIC RESEARCH &amp; OPEN TEXTBOOKS
              </div>
              <h2 className="font-editorial text-[26px] sm:text-[34px] font-bold tracking-[-0.02em] mt-2">
                经济学研究与开放书架
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-1.5 text-[14px] text-[#B8B4AA] hover:text-[#EDECE7] transition-colors"
            >
              进入完整研究频道 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Selector List */}
            <div className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10">
              {RESEARCH_PRODUCTS.map((prod, idx) => {
                const active = activeBookIdx === idx;
                return (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => setActiveBookIdx(idx)}
                    className="w-full text-left py-5 px-2 flex items-start justify-between gap-4 cursor-pointer group"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            active ? 'bg-[#C96442]' : 'bg-[#7A7872]/50'
                          }`}
                        />
                        <h3
                          className={`font-editorial text-[20px] font-bold transition-colors ${
                            active ? 'text-[#EDECE7]' : 'text-[#9E9B93] group-hover:text-[#EDECE7]'
                          }`}
                        >
                          {prod.title}
                        </h3>
                      </div>
                      <p className="text-[13px] text-[#8B8881] pl-6">{prod.badge}</p>
                    </div>
                    <span
                      className={`text-[14px] mt-1 transition-transform ${
                        active ? 'text-[#C96442] translate-x-1' : 'text-[#7A7872]'
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Book Stage */}
            <div className="lg:col-span-7 bg-[#121821] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#080C11] flex items-center justify-center relative">
                <img
                  src={activeBook.cover}
                  alt={activeBook.title}
                  className={
                    activeBook.coverType === 'book'
                      ? 'h-full w-auto object-contain py-3'
                      : 'w-full h-full object-cover'
                  }
                />
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tab text-[12px] tracking-[0.14em] uppercase text-[#C96442]">
                    {activeBook.en}
                  </span>
                  <span className="font-mono-tab text-[12px] text-[#9E9B93]">{activeBook.badge}</span>
                </div>
                <h3 className="font-editorial text-[26px] font-bold">{activeBook.title}</h3>
                <p className="text-[15px] leading-[1.7] text-[#B8B4AA]">{activeBook.summary}</p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href={activeBook.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#EDECE7] text-[#0B0F14] text-[13px] font-medium hover:bg-white transition-colors"
                  >
                    {activeBook.actionLabel} <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <Link
                    to={`/research#${activeBook.anchor}`}
                    className="text-[13px] text-[#B8B4AA] hover:text-[#EDECE7] underline underline-offset-4"
                  >
                    在站内查看体系说明
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Monograph: 如此健康三十年 */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-16 pb-4">
        <a
          href="https://bing.sencium.org/article/2026-11-29-health-economics-thirty-years"
          target="_blank"
          rel="noreferrer"
          className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 hover:border-[#141413]/25 p-5 sm:p-7 transition-all duration-300 hover:shadow-xl"
        >
          <div className="lg:col-span-6 rounded-xl overflow-hidden aspect-[2.35/1] bg-[#141413]">
            <img
              src="/images/health-30-cover.jpg"
              alt="如此健康三十年：健康经济学的发展"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <div className="lg:col-span-6 space-y-3">
            <div className="font-mono-tab text-[11px] tracking-[0.18em] uppercase text-[#C96442]">
              HEALTH ECONOMICS · 长篇综述
            </div>
            <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold leading-[1.3] group-hover:text-[#C96442] transition-colors">
              如此健康三十年：健康经济学的发展
            </h2>
            <p className="text-[14.5px] leading-[1.8] text-[#575652]">
              以两版《健康经济学手册》与近十五年研究进展为主线，从 Arrow (1963) 与 Grossman 健康资本出发，梳理可信度革命、选择市场、医疗供给者激励与中国医改前沿。
            </p>
            <div className="pt-1 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#141413]">
              阅读全文 <ArrowUpRight className="w-4 h-4 text-[#C96442] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        </a>
      </section>

      {/* 4. Dispatches & In-Progress Strip */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20 sm:py-24 border-b border-[#141413]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#7A7872]">
              IN PROGRESS &amp; NOTES
            </div>
            <h2 className="font-editorial text-[32px] font-bold tracking-[-0.02em] mt-2">
              近期推进与研究摘要
            </h2>
          </div>
          <div className="flex items-center gap-5 text-[14px]">
            <Link to="/notes" className="text-[#575652] hover:text-[#141413]">
              进入阅读札记 →
            </Link>
            <Link to="/about#in-progress" className="text-[#575652] hover:text-[#141413]">
              查看「正在做」 →
            </Link>
          </div>
        </div>

        <div className="divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10">
          {topNews.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenArticle(item)}
              className="w-full text-left py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-[#F0EFEA]/70 px-2 transition-colors cursor-pointer group"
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

      {/* 5. Closing Institutional Invitation */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
              ABOUT SENCIUM
            </div>
            <h2 className="font-editorial text-[30px] sm:text-[38px] font-bold leading-[1.28] tracking-[-0.02em]">
              「纵浪大化中，不喜亦不惧。<br />应尽便须尽，无复独多虑。」
            </h2>
            <p className="text-[16px] leading-[1.75] text-[#575652] max-w-2xl">
              申椿（Sencium）是一个面向青年学者与当代思考者的独立研究与知识组织。从经济学出发，关切生、老、病、死的真实境遇，倾力完成手头之事，而后与生活从容相逢。
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#141413] underline underline-offset-4 decoration-[#141413]/30 hover:decoration-[#C96442]"
              >
                走进申椿 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#141413]/10 aspect-[16/10]">
              <img
                src="/images/about-study.jpg"
                alt="申椿书桌"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
