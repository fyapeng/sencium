import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { ChunBreezeCanvas } from '../components/ChunBreezeCanvas';
import { SITE_CONFIG } from '../config/siteConfig';
import { LIFE_RECENT_ISSUES, PROJECT_PRODUCTS, SENECON_PRODUCTS } from '../data/senciumData';
import {
  fetchArchiveIndex,
  prefetchArchiveArticle,
  type ArchiveIndexItem,
} from '../utils/archiveCache';
import { noWidow } from '../utils/typography';

interface HomePageProps {
  onOpenFeedback: () => void;
}

export function HomePage({ onOpenFeedback }: HomePageProps) {
  const [activeIssueIdx, setActiveIssueIdx] = useState(0);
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
  const selectedSeason = LIFE_RECENT_ISSUES[activeIssueIdx];
  const medProject = PROJECT_PRODUCTS[0];
  const utilityProjects = PROJECT_PRODUCTS.slice(1);

  return (
    <div className="bg-white text-[#1D1D1F]">
      {/* 1. Hero — Obsidian Gallery Canvas */}
      <section className="relative min-h-[82vh] lg:min-h-[calc(92vh-56px)] flex items-end overflow-hidden bg-[#0B0C0E]">
        <ChunBreezeCanvas
          src="/images/hero-chun-tree.jpg"
          alt="微风中的大椿树影"
          className="absolute inset-0 w-full h-full"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,12,14,0.18) 0%, rgba(11,12,14,0.28) 42%, rgba(11,12,14,0.78) 80%, rgba(11,12,14,0.94) 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 pb-16 sm:pb-24 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-5"
          >
            <div className="font-display-en text-[18px] italic text-white/75">
              Sencium
            </div>

            <h1 className="font-editorial text-[clamp(26px,4.2vw,54px)] font-bold leading-[1.16] tracking-[-0.025em] text-white sm:whitespace-nowrap [text-wrap:balance]">
              椿，一种生长迅速而无用的树木。
            </h1>

            <p className="text-[16px] sm:text-[17.5px] leading-[1.75] text-white/82 max-w-2xl">
              自由生长，认真求知，热爱生活。
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to={SITE_CONFIG.urls.lifeHub}
                className="press-scale inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#1D1D1F] text-[14px] font-medium hover:bg-[#F5F5F7] transition-colors"
              >
                <span>生活季刊</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to={SITE_CONFIG.urls.econHub}
                className="press-scale inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/14 backdrop-blur-md border border-white/25 text-white text-[14px] font-medium hover:bg-white/22 transition-colors"
              >
                经济学研究
              </Link>
              <Link
                to={SITE_CONFIG.urls.projectsHub}
                className="press-scale inline-flex items-center gap-2 px-5 py-3 rounded-full text-white/85 text-[14px] font-medium hover:text-white transition-colors"
              >
                项目
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Quarterly Cover Feature — Unboxed Pure White Editorial Spread */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <Link
              to={`/blogs/${issue.slug}`}
              onMouseEnter={() => prefetchArchiveArticle(issue.slug)}
              className="block rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] group aspect-[1280/544] bg-[#1D1D1F]"
            >
              <img
                src={issue.cover}
                alt={issue.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.025] transition-transform duration-500 ease-out"
              />
            </Link>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="text-[13px] font-semibold text-[#1F4E5F]">
              {issue.season}
            </div>

            <h2 className="font-editorial text-[28px] sm:text-[38px] font-bold leading-[1.2] tracking-[-0.025em] text-[#1D1D1F] [text-wrap:balance]">
              <Link
                to={`/blogs/${issue.slug}`}
                onMouseEnter={() => prefetchArchiveArticle(issue.slug)}
                className="hover:text-[#1F4E5F] transition-colors"
              >
                {issue.title}
              </Link>
            </h2>

            <p className="text-[16px] leading-[1.82] text-[#515154]">
              {noWidow(issue.subtitle)}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                to={`/blogs/${issue.slug}`}
                onMouseEnter={() => prefetchArchiveArticle(issue.slug)}
                className="press-scale inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1D1D1F] text-white text-[13.5px] font-medium hover:bg-[#333336] transition-colors"
              >
                <span>阅读全文</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.urls.healthecon}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1F4E5F] hover:text-[#163A47] transition-colors"
              >
                <span>健康经济学观察</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Life Quarterly Showcase — Full-Bleed Cool Neutral Apple Band */}
      <section className="bg-[#F5F5F7] py-20 sm:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-editorial text-[30px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
                申椿生活季刊
              </h2>
              <p className="text-[15.5px] text-[#515154]">
                {noWidow('在这里，好好生活。观察科技、社会与日常，留住经得起时间检验的长文。')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                to={SITE_CONFIG.urls.lifeHub}
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[#1F4E5F] hover:text-[#163A47] transition-colors"
              >
                <span>季刊概览</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.urls.life}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#1D1D1F] hover:text-[#1F4E5F] transition-colors"
              >
                <span>打开生活季刊</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-[24px] bg-white shadow-[0_2px_24px_rgba(0,0,0,0.04)] p-7 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.06] pb-5">
              <div className="font-editorial text-[20px] font-bold text-[#1D1D1F]">
                近期卷号
              </div>
              <div
                role="tablist"
                aria-label="近期卷号切换"
                className="inline-flex items-center p-1 rounded-full bg-[#F5F5F7]"
              >
                {LIFE_RECENT_ISSUES.map((item, i) => {
                  const active = activeIssueIdx === i;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveIssueIdx(i)}
                      className={`px-4 py-1.5 rounded-full font-editorial text-[14px] font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-[#1D1D1F] shadow-xs'
                          : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                      }`}
                    >
                      {item.seasonLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <a
                  href={selectedSeason.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-2xl overflow-hidden aspect-[4/3] bg-[#1D1D1F] group"
                >
                  <img
                    src={selectedSeason.image}
                    alt={`${selectedSeason.issueNumber} · ${selectedSeason.title}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </a>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-[13px] font-semibold text-[#1F4E5F]">
                  <span>{selectedSeason.issueNumber}</span>
                  <span className="font-mono-tab text-[#6E6E73] font-normal">{selectedSeason.seasonLabel}</span>
                </div>

                <h3 className="font-editorial text-[28px] sm:text-[34px] font-bold leading-tight tracking-[-0.02em] text-[#1D1D1F]">
                  {selectedSeason.title}
                </h3>

                <p className="text-[15px] leading-[1.82] text-[#515154]">
                  {noWidow(selectedSeason.subtitle)}
                </p>

                <div className="space-y-1.5 pt-3 border-t border-black/[0.06]">
                  <div className="text-[12px] font-medium text-[#6E6E73]">封面故事</div>
                  <div className="font-editorial text-[17px] font-bold text-[#1D1D1F]">
                    {selectedSeason.coverStoryTitle}
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={selectedSeason.href}
                    target="_blank"
                    rel="noreferrer"
                    className="press-scale inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1D1D1F] text-white text-[13.5px] font-medium hover:bg-[#333336] transition-colors"
                  >
                    <span>翻阅本期</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Standalone Projects Showcase — Pure White Gallery Band */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-editorial text-[30px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
                项目
              </h2>
              <p className="text-[15.5px] text-[#515154]">
                {noWidow('把规则推演清楚，做成打开即用的临床参考与轻量工具。')}
              </p>
            </div>
            <Link
              to={SITE_CONFIG.urls.projectsHub}
              className="inline-flex items-center gap-1 text-[14px] font-medium text-[#1F4E5F] hover:text-[#163A47] transition-colors"
            >
              <span>全部项目</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Dark Photographic Feature Card for Medical Manual */}
            <div className="lg:col-span-5 rounded-[24px] bg-[#111317] text-white overflow-hidden flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  src="/images/life-bing.jpg"
                  alt={medProject.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-88"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, rgba(17,19,23,0.06) 0%, #111317 100%)',
                  }}
                />
              </div>

              <div className="p-8 sm:p-10 pt-3 flex flex-col justify-between gap-6 flex-1">
                <div className="space-y-3">
                  <h3 className="font-editorial text-[26px] sm:text-[30px] font-bold leading-snug tracking-[-0.02em]">
                    {medProject.name}
                  </h3>
                  <p className="text-[14.5px] leading-[1.82] text-white/76">
                    {noWidow(medProject.desc)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                  <a
                    href={medProject.href}
                    target="_blank"
                    rel="noreferrer"
                    className="press-scale inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#1D1D1F] text-[13px] font-medium hover:bg-[#F5F5F7] transition-colors"
                  >
                    <span>打开诊疗手册</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <Link
                    to={SITE_CONFIG.urls.projectsHub}
                    className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full text-[13px] text-white/80 hover:text-white transition-colors"
                  >
                    <span>项目概览</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Clean Utility Projects Stack */}
            <div className="lg:col-span-7 rounded-[24px] bg-[#F5F5F7] divide-y divide-black/[0.06] overflow-hidden flex flex-col justify-between">
              {utilityProjects.map((lab) => (
                <a
                  key={lab.name}
                  href={lab.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#EBEBF0]/70 transition-colors no-underline flex-1"
                >
                  <div className="space-y-1.5 max-w-lg">
                    <h4 className="font-editorial text-[20px] font-bold text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                      {lab.name}
                    </h4>
                    <p className="text-[14px] leading-[1.75] text-[#515154]">
                      {noWidow(lab.desc)}
                    </p>
                  </div>
                  <span className="text-[13.5px] font-semibold text-[#1F4E5F] inline-flex items-center gap-1 shrink-0">
                    <span>{lab.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SenEcon Showcase — Obsidian Gallery Band */}
      <section className="bg-[#0B0C0E] text-white py-20 sm:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-editorial text-[30px] sm:text-[38px] font-bold tracking-[-0.025em]">
                经济学研究
              </h2>
              <p className="text-[15.5px] text-white/65">
                回到原典与识别，为严肃研究留出清晰底稿。
              </p>
            </div>
            <Link
              to={SITE_CONFIG.urls.econHub}
              className="inline-flex items-center gap-1 text-[14px] text-[#7CB7C9] hover:text-white transition-colors"
            >
              <span>经济学研究概览</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Highlighted OpenCourseWare Stage */}
          <div className="rounded-[24px] bg-[#14161A] border border-white/[0.08] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-editorial text-[28px] sm:text-[34px] font-bold tracking-[-0.02em]">
                {SENECON_PRODUCTS[0].name}
              </h3>
              <p className="text-[15.5px] leading-[1.82] text-white/75 max-w-2xl">
                {noWidow(SENECON_PRODUCTS[0].desc)}
              </p>
              <div className="pt-1">
                <a
                  href={SITE_CONFIG.urls.ocw}
                  target="_blank"
                  rel="noreferrer"
                  className="press-scale inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#1D1D1F] text-[13.5px] font-medium hover:bg-[#F5F5F7] transition-colors"
                >
                  <span>{SENECON_PRODUCTS[0].ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4 items-center">
              <div className="rounded-xl overflow-hidden bg-[#08131E]">
                <img
                  src="/assets/structural-cover.webp"
                  alt="结构估计导论"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
              <div className="rounded-xl overflow-hidden bg-[#08131E]">
                <img
                  src="/assets/transport-cover.webp"
                  alt="最优运输理论"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>

          {/* Hairline-Divided Dark Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
            {SENECON_PRODUCTS.slice(1, 7).map((item) => {
              const cardBody = (
                <div className="py-6 border-t border-white/[0.10] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-editorial text-[20px] font-bold text-white group-hover:text-[#7CB7C9] transition-colors">
                      {item.name}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-white/45 group-hover:text-[#7CB7C9] shrink-0 transition-colors" aria-hidden="true" />
                  </div>
                  <p className="text-[14px] leading-[1.78] text-white/65">{noWidow(item.desc)}</p>
                </div>
              );

              return item.external ? (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group block no-underline"
                >
                  {cardBody}
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className="group block no-underline"
                >
                  {cardBody}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Recent Blogs — Pure White Newsroom Index */}
      <section className="bg-white py-20 sm:py-28 border-b border-black/[0.06]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-1.5">
              <h2 className="font-editorial text-[30px] sm:text-[36px] font-bold tracking-[-0.025em]">
                近期随笔
              </h2>
              <p className="text-[15.5px] text-[#515154]">
                围绕经济制度、计量方法与读书观影的长文札记，按时间顺次收录。
              </p>
            </div>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-1 text-[14px] font-medium text-[#1F4E5F] hover:text-[#163A47] transition-colors"
            >
              <span>全部随笔</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-black/[0.07] border-t border-b border-black/[0.07]">
            {recentBlogs.map((post) => (
              <Link
                key={post.slug}
                to={`/blogs/${encodeURIComponent(post.slug)}`}
                onMouseEnter={() => prefetchArchiveArticle(post.slug)}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-6 items-baseline hover:bg-[#F5F5F7]/70 px-3 -mx-3 rounded-xl transition-colors group"
              >
                <div className="md:col-span-2 font-mono-tab text-[13px] text-[#6E6E73]">
                  {post.date}
                </div>
                <div className="md:col-span-2 text-[13px] text-[#1F4E5F] font-medium">
                  {post.category}
                </div>
                <div className="md:col-span-7 space-y-1">
                  <div className="font-editorial text-[19px] font-bold text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                    {post.title}
                  </div>
                  <p className="text-[13.5px] text-[#515154] line-clamp-1">{post.summary}</p>
                </div>
                <div className="hidden md:flex md:col-span-1 justify-end text-[#6E6E73] group-hover:text-[#1F4E5F] transition-colors">
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Closing Statement */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-editorial text-[28px] sm:text-[38px] font-bold leading-[1.28] tracking-[-0.025em] text-[#1D1D1F]">
              「纵浪大化中，不喜亦不惧。
              <br />
              应尽便须尽，无复独多虑。」
            </h2>
            <p className="text-[16px] leading-[1.82] text-[#515154] max-w-2xl">
              {noWidow(
                '申椿（Sencium）是一处独立的研究与写作据点。我们做严谨的经济学讲义与文献梳理，也关切具体人间的生老病死，尽力把眼前的事情写透、做好，剩下的交给时间。',
              )}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#1F4E5F] hover:text-[#163A47] transition-colors"
              >
                <span>关于申椿</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={onOpenFeedback}
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[#515154] hover:text-[#1D1D1F] transition-colors cursor-pointer"
              >
                <span>联系与反馈</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-[0_16px_44px_rgba(0,0,0,0.08)] aspect-[16/10] bg-[#F5F5F7]">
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
