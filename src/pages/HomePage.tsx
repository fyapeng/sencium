import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ChunBreezeCanvas } from '../components/ChunBreezeCanvas';
import { SITE_CONFIG } from '../config/siteConfig';
import { LIFE_HALL_CARDS, SENECON_PRODUCTS, SENLIFE_PRODUCTS } from '../data/senciumData';
import {
  fetchArchiveIndex,
  prefetchArchiveArticle,
  type ArchiveIndexItem,
} from '../utils/archiveCache';

interface HomePageProps {
  onOpenFeedback: () => void;
}

export function HomePage({ onOpenFeedback }: HomePageProps) {
  const [activeHallIdx, setActiveHallIdx] = useState(2);
  const [recentBlogs, setRecentBlogs] = useState<ArchiveIndexItem[]>([]);

  useEffect(() => {
    fetchArchiveIndex()
      .then((list) => {
        setRecentBlogs(
          list
            .filter((a) => a.slug !== SITE_CONFIG.currentIssue.slug)
            .slice(0, 4),
        );
      })
      .catch(() => {});
  }, []);

  const issue = SITE_CONFIG.currentIssue;

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* 1. Hero */}
      <section className="relative min-h-[80vh] lg:min-h-[calc(92vh-72px)] flex items-end overflow-hidden bg-[#101214]">
        <ChunBreezeCanvas
          src="/images/hero-chun-tree.jpg"
          alt="微风中的大椿树影"
          className="absolute inset-0 w-full h-full"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,16,19,0.20) 0%, rgba(14,16,19,0.28) 40%, rgba(14,16,19,0.75) 78%, rgba(14,16,19,0.92) 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 pb-16 sm:pb-24 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            <div className="font-display-en text-[17px] italic text-[#FAF9F5]/80">
              Sencium
            </div>

            <h1 className="font-editorial text-[clamp(24px,4vw,52px)] font-bold leading-[1.2] tracking-[-0.015em] text-[#FAF9F5] sm:whitespace-nowrap">
              椿，一种生长迅速而无用的树木。
            </h1>

            <p className="text-[15.5px] sm:text-[17px] leading-[1.75] text-[#FAF9F5]/82 max-w-2xl">
              以现代经济学理解世界运转，于岁年春秋间关切生命与日常。
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to={SITE_CONFIG.urls.lifeHub}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF9F5] text-[#141413] text-[14px] font-medium hover:bg-[#EAE6DC] transition-colors"
              >
                岁年春秋 <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={SITE_CONFIG.urls.econHub}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/32 text-[#FAF9F5] text-[14px] font-medium hover:bg-white/10 transition-colors"
              >
                经济学研究
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Quarterly Cover Feature */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-20 sm:py-24 border-b border-[#141413]/10">
        <div className="rounded-3xl bg-[#F0EFEA] border border-[#141413]/10 p-7 sm:p-11 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <Link
              to={`/blogs/${issue.slug}`}
              onMouseEnter={() => prefetchArchiveArticle(issue.slug)}
              className="block rounded-2xl overflow-hidden border border-[#141413]/12 shadow-lg group aspect-[16/10] bg-[#141413]"
            >
              <img
                src={issue.cover}
                alt={issue.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="text-[13px] font-medium text-[#C96442]">
              {issue.season}
            </div>

            <h2 className="font-editorial text-[26px] sm:text-[36px] font-bold leading-[1.22] tracking-[-0.02em]">
              <Link
                to={`/blogs/${issue.slug}`}
                onMouseEnter={() => prefetchArchiveArticle(issue.slug)}
                className="hover:text-[#C96442] transition-colors"
              >
                {issue.title}
              </Link>
            </h2>

            <p className="text-[15.5px] leading-[1.85] text-[#575652]">
              {issue.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to={`/blogs/${issue.slug}`}
                onMouseEnter={() => prefetchArchiveArticle(issue.slug)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#141413] text-[#FAF9F5] text-[13.5px] font-medium hover:opacity-88 transition-opacity"
              >
                阅读全文 <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE_CONFIG.urls.healthecon}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#141413]/20 text-[13.5px] font-medium hover:bg-black/5 transition-colors"
              >
                健康经济学观察 <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SenLife Roadshow Showcase */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-20 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-[-0.02em]">
              岁年春秋
            </h2>
            <p className="text-[15px] text-[#575652]">
              关注诊疗常识、生老病死四季读本、传统数术与日常物理游艺。
            </p>
          </div>
          <Link
            to={SITE_CONFIG.urls.lifeHub}
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#575652] hover:text-[#141413] transition-colors"
          >
            岁年春秋概览 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Medical Reference Roadshow Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#141413] text-[#FAF9F5] overflow-hidden flex flex-col justify-between">
            <div className="aspect-[16/10] overflow-hidden relative">
              <img
                src="/images/life-bing.jpg"
                alt="诊疗手册"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-85"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, rgba(20,20,19,0.05) 0%, #141413 100%)',
                }}
              />
            </div>

            <div className="p-8 sm:p-10 pt-4 flex flex-col justify-between gap-6 flex-1">
              <div className="space-y-3">
                <h3 className="font-editorial text-[26px] sm:text-[30px] font-bold leading-snug">
                  诊疗手册
                </h3>
                <p className="text-[14.5px] leading-[1.82] text-[#FAF9F5]/78">
                  {SENLIFE_PRODUCTS[0].desc}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/12">
                <a
                  href={SITE_CONFIG.urls.med}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FAF9F5] text-[#141413] text-[13px] font-medium hover:bg-[#EAE6DC] transition-colors"
                >
                  打开诊疗手册 <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  to={SITE_CONFIG.urls.lifeHub}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/25 text-[13px] text-[#FAF9F5] hover:bg-white/10 transition-colors"
                >
                  了解更多
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Four Seasons Reader + Traditional Rules & Billiards Labs */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="rounded-3xl bg-[#F0EFEA] border border-[#141413]/10 p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="font-editorial text-[21px] font-bold">
                  四季读本
                </div>
                <div className="flex items-center gap-1.5">
                  {LIFE_HALL_CARDS.map((h, i) => (
                    <button
                      key={h.key}
                      type="button"
                      onClick={() => setActiveHallIdx(i)}
                      className={`w-9 h-9 rounded-full font-editorial text-[15px] font-bold transition-colors cursor-pointer ${
                        activeHallIdx === i
                          ? 'bg-[#141413] text-[#FAF9F5]'
                          : 'bg-[#FAF9F5] text-[#575652] hover:text-[#141413] border border-[#141413]/10'
                      }`}
                    >
                      {h.char}
                    </button>
                  ))}
                </div>
              </div>

              {(() => {
                const activeHall = LIFE_HALL_CARDS[activeHallIdx];
                return (
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-1">
                    <div className="sm:col-span-5 rounded-2xl overflow-hidden aspect-[16/11] border border-[#141413]/10">
                      <img
                        src={activeHall.image}
                        alt={activeHall.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-7 space-y-2.5">
                      <div className="text-[12.5px] font-medium text-[#C96442]">
                        {activeHall.name}
                      </div>
                      <h4 className="font-editorial text-[21px] font-bold leading-snug">
                        {activeHall.title}
                      </h4>
                      <p className="text-[13.5px] leading-[1.78] text-[#575652]">
                        {activeHall.subtitle}
                      </p>
                      <div className="pt-1">
                        <a
                          href={activeHall.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#141413] hover:text-[#C96442] transition-colors"
                        >
                          阅读当季选篇 <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SENLIFE_PRODUCTS.slice(2).map((lab) => (
                <a
                  key={lab.name}
                  href={lab.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 hover:border-[#C96442] p-5 flex flex-col justify-between gap-3 transition-colors no-underline"
                >
                  <div className="space-y-1.5">
                    <h4 className="font-editorial text-[18px] font-bold text-[#141413] group-hover:text-[#C96442] transition-colors">
                      {lab.name}
                    </h4>
                    <p className="text-[13px] leading-[1.68] text-[#575652]">
                      {lab.desc}
                    </p>
                  </div>
                  <span className="text-[13px] font-medium text-[#141413] inline-flex items-center gap-1">
                    {lab.ctaLabel} <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SenEcon Showcase */}
      <section className="bg-[#0F1216] text-[#EDECE7] py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-[-0.02em]">
                经济学研究
              </h2>
              <p className="text-[15px] text-[#9E9B93]">
                课程讲义、文献观察站与研究工具。
              </p>
            </div>
            <Link
              to={SITE_CONFIG.urls.econHub}
              className="inline-flex items-center gap-1.5 text-[14px] text-[#B8B4AA] hover:text-[#EDECE7] transition-colors"
            >
              经济学研究概览 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Highlighted OpenCourseWare Card */}
          <div className="rounded-3xl bg-[#161B22] border border-white/10 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-editorial text-[26px] sm:text-[32px] font-bold">
                申椿学堂 · Sencium OpenCourseWare
              </h3>
              <p className="text-[15px] leading-[1.82] text-[#B8B4AA] max-w-2xl">
                整理《结构估计导论》与《最优运输理论》完整讲义文本，支持在线分章阅读与配套 Python、Julia 代码对照。
              </p>
              <div className="pt-1">
                <a
                  href={SITE_CONFIG.urls.ocw}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#EDECE7] text-[#0F1216] text-[13.5px] font-medium hover:bg-white transition-colors"
                >
                  进入申椿学堂 <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4 items-center">
              <div className="rounded-xl overflow-hidden border border-white/12 bg-[#08131E] shadow-xl">
                <img
                  src="/assets/structural-cover.webp"
                  alt="结构估计导论"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-white/12 bg-[#08131E] shadow-xl">
                <img
                  src="/assets/transport-set.webp"
                  alt="最优运输理论"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>

          {/* 3x2 Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SENECON_PRODUCTS.slice(1, 7).map((item) => {
              const cardBody = (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-editorial text-[20px] font-bold text-[#EDECE7] group-hover:text-[#E89578] transition-colors">
                      {item.name}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#EDECE7] shrink-0 transition-colors" />
                  </div>
                  <p className="text-[14px] leading-[1.78] text-[#9E9B93]">{item.desc}</p>
                </div>
              );

              return item.external ? (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl bg-[#161B22] border border-white/10 hover:border-white/25 p-6 sm:p-7 transition-colors"
                >
                  {cardBody}
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className="group rounded-2xl bg-[#161B22] border border-white/10 hover:border-white/25 p-6 sm:p-7 transition-colors"
                >
                  {cardBody}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Recent Blogs */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-20 sm:py-24 border-b border-[#141413]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5">
            <h2 className="font-editorial text-[28px] sm:text-[34px] font-bold tracking-[-0.02em]">
              近期随笔
            </h2>
            <p className="text-[15px] text-[#575652]">
              论文精读、计量方法、思想史笔记与日常随想。
            </p>
          </div>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#575652] hover:text-[#141413]"
          >
            全部随笔 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10">
          {recentBlogs.map((post) => (
            <Link
              key={post.slug}
              to={`/blogs/${encodeURIComponent(post.slug)}`}
              onMouseEnter={() => prefetchArchiveArticle(post.slug)}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-[#F0EFEA]/70 px-3 transition-colors group"
            >
              <div className="md:col-span-2 font-mono-tab text-[13px] text-[#7A7872]">
                {post.date}
              </div>
              <div className="md:col-span-2 text-[13px] text-[#C96442] font-medium">
                {post.category}
              </div>
              <div className="md:col-span-6 space-y-1">
                <div className="font-editorial text-[19px] font-bold group-hover:text-[#C96442] transition-colors">
                  {post.title}
                </div>
                <p className="text-[13.5px] text-[#575652] line-clamp-1">{post.summary}</p>
              </div>
              <div className="md:col-span-2 md:text-right text-[13px] text-[#7A7872] group-hover:text-[#141413]">
                阅读全文 →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Closing Invitation */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold leading-[1.3] tracking-[-0.02em]">
              「纵浪大化中，不喜亦不惧。
              <br />
              应尽便须尽，无复独多虑。」
            </h2>
            <p className="text-[15.5px] leading-[1.82] text-[#575652] max-w-2xl">
              申椿（Sencium）是一个面向青年学者与当代思考者的独立研究与知识组织。从经济学出发，关切岁年春秋与生老病死的真实境遇，倾力完成手头之事，而后与生活从容相逢。
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#141413] underline underline-offset-4 decoration-[#141413]/30 hover:decoration-[#C96442]"
              >
                关于申椿 <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={onOpenFeedback}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#575652] hover:text-[#141413] cursor-pointer"
              >
                联系与反馈 →
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#141413]/10 aspect-[16/10]">
              <img
                src="/images/about-study.jpg"
                alt="申椿书桌"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
