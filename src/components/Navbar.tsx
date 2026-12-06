import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BLOG_COLLECTIONS } from '../data/senciumData';
import { SenciumMark } from './SenciumMark';

type CurtainKey = 'senlife' | 'senecon' | 'blogs' | 'about';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenWechat: () => void;
  onOpenFeedback: () => void;
}

const FEATURED_BLOGS = [
  {
    slug: '2026-11-29-health-economics-thirty-years',
    title: '如此健康三十年：健康经济学的发展',
    date: '2026.11',
  },
  {
    slug: '2026-12-01-assa-2027-healthecon-56-papers',
    title: 'ASSA 2027 健康经济学核心论文导览（56 篇）',
    date: '2026.12',
  },
  {
    slug: '2026-10-12-nobel-2026-microfoundations',
    title: '2026 诺贝尔经济学奖：宏观经济稳定的微观基础',
    date: '2026.10',
  },
  {
    slug: '2026-07-10-heterogeneous-did-modern-view',
    title: '理解异质性 DID：现代观点',
    date: '2026.07',
  },
];

export function Navbar({ onOpenSearch, onOpenWechat, onOpenFeedback }: NavbarProps) {
  const { pathname } = useLocation();
  const [activeCurtain, setActiveCurtain] = useState<CurtainKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 10;
      if (scrolledRef.current !== next) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setActiveCurtain(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!activeCurtain) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCurtain(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCurtain]);

  const openMenu = (key: CurtainKey) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setActiveCurtain(key);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setActiveCurtain(null), 150);
  };

  const cancelClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  };

  const closeImmediately = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setActiveCurtain(null);
  };

  const isRouteActive = (key: CurtainKey) => {
    if (key === 'senlife') return pathname.startsWith('/life');
    if (key === 'senecon')
      return pathname.startsWith('/econ') || pathname.startsWith('/research') || pathname.startsWith('/frontier');
    if (key === 'blogs') return pathname.startsWith('/blogs') || pathname.startsWith('/notes');
    if (key === 'about') return pathname.startsWith('/about') || pathname.startsWith('/progress');
    return false;
  };

  const renderTrigger = (key: CurtainKey, label: string, to: string) => {
    const isOpen = activeCurtain === key;
    const isCurrent = isRouteActive(key);
    return (
      <Link
        to={to}
        onMouseEnter={() => openMenu(key)}
        onFocus={() => openMenu(key)}
        onClick={closeImmediately}
        className={`relative h-[72px] inline-flex items-center gap-1 px-3.5 text-[14px] font-medium transition-colors ${
          isOpen || isCurrent ? 'text-[#141413]' : 'text-[#4A4945] hover:text-[#141413]'
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 opacity-55 transition-transform duration-200 ${
            isOpen ? 'rotate-180 opacity-100 text-[#C96442]' : ''
          }`}
        />
        <span
          className={`pointer-events-none absolute bottom-0 left-3.5 right-3.5 h-[2px] origin-center bg-[#C96442] transition-[transform,opacity] duration-150 ${
            isOpen || isCurrent ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
          }`}
        />
      </Link>
    );
  };

  const linkRowClass =
    'group flex items-center justify-between py-2 text-[17px] font-medium text-[#141413] hover:text-[#C96442] transition-colors';

  return (
    <>
      <header
        onMouseLeave={scheduleClose}
        className={`sticky top-0 z-40 bg-[#FAF9F5] transition-colors duration-150 ${
          activeCurtain
            ? 'border-b border-[#141413]/8'
            : scrolled
            ? 'border-b border-[#141413]/10'
            : 'border-b border-[#141413]/[0.06]'
        } text-[#141413]`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
          {/* Left Cluster: Brand Logo + Primary Content Lines */}
          <div className="flex items-center gap-7 lg:gap-10">
            <Link
              to="/"
              onClick={closeImmediately}
              className="flex items-center gap-2.5 shrink-0 group no-underline"
              aria-label="申椿 Sencium 首页"
            >
              <SenciumMark className="h-7 w-7 text-[#141413] transition-transform duration-300 group-hover:scale-105" />
              <div className="flex items-baseline gap-2">
                <span className="font-editorial text-[20px] font-bold tracking-[-0.02em]">
                  {SITE_CONFIG.brandZh}
                </span>
                <span className="font-display-en text-[14px] tracking-[0.22em] uppercase text-[#141413]/65 hidden sm:inline">
                  {SITE_CONFIG.brandEn}
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label="主干栏目导航">
              {renderTrigger('senlife', '岁年春秋', SITE_CONFIG.urls.lifeHub)}
              {renderTrigger('senecon', '经济学研究', SITE_CONFIG.urls.econHub)}
              {renderTrigger('blogs', '随笔', '/blogs')}
            </nav>
          </div>

          {/* Right Cluster: About + Contact/Feedback + Search + WeChat */}
          <div className="flex items-center gap-2.5">
            <div className="hidden lg:flex items-center mr-1">
              {renderTrigger('about', '关于', '/about')}
            </div>

            <button
              type="button"
              onClick={() => {
                closeImmediately();
                onOpenFeedback();
              }}
              onMouseEnter={closeImmediately}
              className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full border border-[#141413]/15 bg-[#F0EFEA]/80 hover:bg-[#E6E3DA] text-[13px] font-medium text-[#141413] transition-colors cursor-pointer"
            >
              联系反馈
            </button>

            <button
              type="button"
              onClick={() => {
                closeImmediately();
                onOpenSearch();
              }}
              onMouseEnter={closeImmediately}
              aria-label="全局搜索"
              title="搜索全站内容 (⌘K / Ctrl+K)"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-[#141413]/[0.06] text-[#141413] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                closeImmediately();
                onOpenWechat();
              }}
              onMouseEnter={closeImmediately}
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-[#141413] text-[#FAF9F5] text-[13px] font-medium hover:opacity-88 transition-opacity cursor-pointer"
            >
              公众号
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="打开导航菜单"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F0EFEA] text-[#141413]"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Full-Width Edge-to-Edge Curtain Mega-Menu (Spacious, Titles-Only Columns) */}
        <AnimatePresence>
          {activeCurtain && (
            <motion.div
              key={activeCurtain}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              className="hidden lg:block absolute left-0 right-0 top-full bg-[#FAF9F5] border-b border-[#141413]/12 shadow-[0_24px_48px_rgba(14,16,19,0.10)] will-change-transform z-50"
            >
              <div className="max-w-[1360px] mx-auto px-8 py-12">
                {/* 1. 岁年春秋 Curtain — 3 Clean Columns */}
                {activeCurtain === 'senlife' && (
                  <div className="grid grid-cols-12 divide-x divide-[#141413]/8">
                    <div className="col-span-4 pr-10 flex flex-col justify-between gap-8">
                      <div className="space-y-3">
                        <h3 className="font-editorial text-[28px] font-bold tracking-tight">
                          岁年春秋
                        </h3>
                        <p className="text-[14.5px] leading-[1.8] text-[#575652]">
                          关注身体、岁月、传统历术与日常器物的人文与科学空间。
                        </p>
                      </div>
                      <Link
                        to={SITE_CONFIG.urls.lifeHub}
                        onClick={closeImmediately}
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#141413] hover:text-[#C96442] transition-colors group w-fit"
                      >
                        <span>概览</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>

                    <div className="col-span-4 px-10 space-y-3">
                      <div className="text-[12px] font-medium text-[#7A7872] mb-3">
                        生命与医学
                      </div>
                      <a
                        href={SITE_CONFIG.urls.med}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[19px] font-semibold">诊疗手册</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#C96442] transition-colors" />
                      </a>
                      <Link
                        to={`${SITE_CONFIG.urls.lifeHub}#seasons`}
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[19px] font-semibold">四季读本</span>
                        <ArrowRight className="w-4 h-4 text-[#7A7872] opacity-0 group-hover:opacity-100 group-hover:text-[#C96442] transition-all" />
                      </Link>
                    </div>

                    <div className="col-span-4 pl-10 space-y-3">
                      <div className="text-[12px] font-medium text-[#7A7872] mb-3">
                        数术与游艺
                      </div>
                      <a
                        href={SITE_CONFIG.urls.liuyao}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[19px] font-semibold">六爻排盘</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#C96442] transition-colors" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.xliuren}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[19px] font-semibold">小六壬详断</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#C96442] transition-colors" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.liuren}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[19px] font-semibold">小六壬速查</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#C96442] transition-colors" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.cuelab}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[19px] font-semibold">台球物理实验室</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#C96442] transition-colors" />
                      </a>
                    </div>
                  </div>
                )}

                {/* 2. 经济学研究 Curtain — 4 Clean Tencent-Style Columns */}
                {activeCurtain === 'senecon' && (
                  <div className="grid grid-cols-12 divide-x divide-[#141413]/8">
                    <div className="col-span-3 pr-8 flex flex-col justify-between gap-8">
                      <div className="space-y-3">
                        <h3 className="font-editorial text-[28px] font-bold tracking-tight">
                          经济学研究
                        </h3>
                        <p className="text-[14.5px] leading-[1.8] text-[#575652]">
                          经济学课程讲义、实证方法、研究观察与文献索引。
                        </p>
                      </div>
                      <Link
                        to={SITE_CONFIG.urls.econHub}
                        onClick={closeImmediately}
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#141413] hover:text-[#C96442] transition-colors group w-fit"
                      >
                        <span>概览</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>

                    <div className="col-span-3 px-8 space-y-2">
                      <div className="text-[12px] font-medium text-[#7A7872] mb-3">
                        课程与经典
                      </div>
                      <a
                        href={SITE_CONFIG.urls.ocw}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">申椿学堂</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#C96442]" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.ume}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">理解现代经济学</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#C96442]" />
                      </a>
                    </div>

                    <div className="col-span-3 px-8 space-y-2">
                      <div className="text-[12px] font-medium text-[#7A7872] mb-3">
                        观察与方法
                      </div>
                      <a
                        href={SITE_CONFIG.urls.healthecon}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">健康经济学观察</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#C96442]" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.methods}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">实证研究方法</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#C96442]" />
                      </a>
                      <Link
                        to="/frontier"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">经济学前沿</span>
                        <ArrowRight className="w-4 h-4 text-[#7A7872] opacity-0 group-hover:opacity-100 group-hover:text-[#C96442] transition-all" />
                      </Link>
                    </div>

                    <div className="col-span-3 pl-8 space-y-2">
                      <div className="text-[12px] font-medium text-[#7A7872] mb-3">
                        文献追踪
                      </div>
                      <a
                        href={SITE_CONFIG.urls.senlab}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">SenLab 文献库</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#C96442]" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.nber}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">NBER 每周论文</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#C96442]" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.top5papers}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">五大刊最新论文</span>
                        <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#C96442]" />
                      </a>
                    </div>
                  </div>
                )}

                {/* 3. 随笔 Curtain — OpenAI-Style Clean Collections + Single-Line Featured Titles */}
                {activeCurtain === 'blogs' && (
                  <div className="grid grid-cols-12 gap-12">
                    <div className="col-span-5 space-y-2">
                      <div className="text-[12px] font-medium text-[#7A7872] mb-3">
                        专题合集
                      </div>
                      <div className="space-y-1">
                        {BLOG_COLLECTIONS.map((col) => {
                          const target =
                            col.key === '全部'
                              ? '/blogs'
                              : `/blogs?category=${encodeURIComponent(col.key)}`;
                          return (
                            <Link
                              key={col.key}
                              to={target}
                              onClick={closeImmediately}
                              className="group flex items-center justify-between py-1.5 text-[20px] font-editorial font-semibold text-[#141413] hover:text-[#C96442] transition-colors"
                            >
                              <span>{col.label}</span>
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C96442] opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <div className="col-span-7 pl-12 border-l border-[#141413]/8 space-y-3">
                      <div className="text-[12px] font-medium text-[#7A7872] mb-3">
                        近期代表作
                      </div>
                      <div className="divide-y divide-[#141413]/8">
                        {FEATURED_BLOGS.map((post) => (
                          <Link
                            key={post.slug}
                            to={`/blogs/${post.slug}`}
                            onClick={closeImmediately}
                            className="group flex items-baseline justify-between gap-6 py-3.5 hover:text-[#C96442] transition-colors"
                          >
                            <span className="font-editorial text-[17px] font-semibold">
                              {post.title}
                            </span>
                            <span className="font-mono-tab text-[12.5px] text-[#7A7872] shrink-0">
                              {post.date}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. 关于 Curtain — Compact Two-Column Strip */}
                {activeCurtain === 'about' && (
                  <div className="grid grid-cols-12 gap-12">
                    <div className="col-span-5 space-y-2">
                      <div className="text-[12px] font-medium text-[#7A7872] mb-3">
                        关于申椿
                      </div>
                      {[
                        { label: '理念与缘起', to: '/about#manifesto' },
                        { label: '近期工作', to: '/about#in-progress' },
                        { label: '产品索引', to: '/about#ecosystem' },
                      ].map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={closeImmediately}
                          className="group flex items-center justify-between py-2 text-[20px] font-editorial font-semibold text-[#141413] hover:text-[#C96442] transition-colors"
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="w-4 h-4 text-[#7A7872] opacity-0 group-hover:opacity-100 group-hover:text-[#C96442] transition-all" />
                        </Link>
                      ))}
                    </div>

                    <div className="col-span-7 pl-12 border-l border-[#141413]/8 space-y-2">
                      <div className="text-[12px] font-medium text-[#7A7872] mb-3">
                        联络与交流
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          closeImmediately();
                          onOpenFeedback();
                        }}
                        className="w-full text-left flex items-center justify-between py-2 text-[18px] font-editorial font-semibold text-[#141413] hover:text-[#C96442] transition-colors cursor-pointer"
                      >
                        <span>意见与勘误反馈</span>
                        <ArrowRight className="w-4 h-4 text-[#7A7872]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          closeImmediately();
                          onOpenWechat();
                        }}
                        className="w-full text-left flex items-center justify-between py-2 text-[18px] font-editorial font-semibold text-[#141413] hover:text-[#C96442] transition-colors cursor-pointer"
                      >
                        <span>微信公众号：申椿</span>
                        <ArrowRight className="w-4 h-4 text-[#7A7872]" />
                      </button>
                      {SITE_CONFIG.contactEmail && (
                        <a
                          href={`mailto:${SITE_CONFIG.contactEmail}`}
                          onClick={closeImmediately}
                          className="flex items-center justify-between py-2 text-[17px] font-mono-tab text-[#575652] hover:text-[#C96442] transition-colors"
                        >
                          <span>{SITE_CONFIG.contactEmail}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden border-t border-[#141413]/10 bg-[#FAF9F5]"
            >
              <div className="px-5 py-6 space-y-5">
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to={SITE_CONFIG.urls.lifeHub}
                    className="p-3.5 rounded-xl bg-[#F0EFEA]"
                  >
                    <div className="font-editorial text-[16px] font-bold">岁年春秋</div>
                  </Link>
                  <Link
                    to={SITE_CONFIG.urls.econHub}
                    className="p-3.5 rounded-xl bg-[#F0EFEA]"
                  >
                    <div className="font-editorial text-[16px] font-bold">经济学研究</div>
                  </Link>
                  <Link
                    to="/blogs"
                    className="p-3.5 rounded-xl bg-[#F0EFEA]"
                  >
                    <div className="font-editorial text-[16px] font-bold">随笔</div>
                  </Link>
                  <Link
                    to="/about"
                    className="p-3.5 rounded-xl bg-[#F0EFEA]"
                  >
                    <div className="font-editorial text-[16px] font-bold">关于申椿</div>
                  </Link>
                </div>

                <div className="flex items-center gap-2.5 pt-2 border-t border-[#141413]/10">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenFeedback();
                    }}
                    className="flex-1 py-2.5 rounded-full border border-[#141413]/20 text-[13px] font-medium cursor-pointer"
                  >
                    联系反馈
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenWechat();
                    }}
                    className="flex-1 py-2.5 rounded-full bg-[#141413] text-[#FAF9F5] text-[13px] font-medium cursor-pointer"
                  >
                    关注公众号
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Dimmed Backdrop when Curtain Mega-Menu is Open */}
      <AnimatePresence>
        {activeCurtain && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={closeImmediately}
            aria-hidden="true"
            className="hidden lg:block fixed inset-0 top-[72px] z-30 bg-[#0B0F14]/32"
          />
        )}
      </AnimatePresence>
    </>
  );
}
