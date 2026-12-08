import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronRight, Menu, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BLOG_COLLECTIONS } from '../data/senciumData';
import { SenciumMark } from './SenciumMark';
import { noWidow } from '../utils/typography';

type CurtainKey = 'life' | 'econ' | 'projects' | 'blogs' | 'about';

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
    if (key === 'life') return pathname.startsWith('/life');
    if (key === 'econ')
      return pathname.startsWith('/econ') || pathname.startsWith('/research') || pathname.startsWith('/frontier');
    if (key === 'projects') return pathname.startsWith('/projects');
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
        className={`relative h-14 inline-flex items-center gap-1 px-3.5 text-[13.5px] font-medium transition-colors duration-150 ${
          isOpen || isCurrent ? 'text-[#1D1D1F]' : 'text-[#515154] hover:text-[#1D1D1F]'
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`w-3 h-3 opacity-45 transition-transform duration-150 ${
            isOpen ? 'rotate-180 opacity-90 text-[#1F4E5F]' : ''
          }`}
        />
        <span
          className={`pointer-events-none absolute bottom-0 left-3.5 right-3.5 h-[2px] origin-center bg-[#1F4E5F] transition-[transform,opacity] duration-150 ${
            isOpen || isCurrent ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
          }`}
        />
      </Link>
    );
  };

  const linkRowClass =
    'group flex items-center justify-between py-2 text-[17px] font-medium text-[#1D1D1F] hover:text-[#1F4E5F] transition-colors duration-150';

  return (
    <>
      <header
        onMouseLeave={scheduleClose}
        className={`sticky top-0 z-40 transition-colors duration-150 text-[#1D1D1F] ${
          activeCurtain
            ? 'bg-white border-b border-black/[0.08]'
            : scrolled
            ? 'bg-white/85 backdrop-blur-xl backdrop-saturate-150 border-b border-black/[0.09]'
            : 'bg-white/80 backdrop-blur-xl backdrop-saturate-150 border-b border-black/[0.06]'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-6">
          {/* Left Cluster: Brand Mark + Primary Navigation */}
          <div className="flex items-center gap-7 lg:gap-9">
            <Link
              to="/"
              onClick={closeImmediately}
              className="flex items-center gap-2 shrink-0 group no-underline"
              aria-label="申椿 Sencium 首页"
            >
              <SenciumMark className="h-6 w-6 text-[#1D1D1F] transition-transform duration-200 group-hover:scale-105" />
              <div className="flex items-baseline gap-2">
                <span className="font-editorial text-[18.5px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                  {SITE_CONFIG.brandZh}
                </span>
                <span className="font-display-en text-[15px] italic text-[#6E6E73] hidden sm:inline">
                  {SITE_CONFIG.brandEn}
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-0.5" aria-label="主干栏目导航">
              {renderTrigger('life', '生活季刊', SITE_CONFIG.urls.lifeHub)}
              {renderTrigger('econ', '经济学研究', SITE_CONFIG.urls.econHub)}
              {renderTrigger('projects', '项目', SITE_CONFIG.urls.projectsHub)}
              {renderTrigger('blogs', '随笔', '/blogs')}
              {renderTrigger('about', '关于', '/about')}
            </nav>
          </div>

          {/* Right Utility Cluster */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                closeImmediately();
                onOpenFeedback();
              }}
              onMouseEnter={closeImmediately}
              className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full text-[13px] font-medium text-[#515154] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors duration-150 cursor-pointer press-scale"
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
              className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-[#F5F5F7] text-[#515154] hover:text-[#1D1D1F] transition-colors duration-150 cursor-pointer press-scale"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                closeImmediately();
                onOpenWechat();
              }}
              onMouseEnter={closeImmediately}
              className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#1D1D1F] text-white text-[12.5px] font-medium hover:bg-[#333336] transition-colors duration-150 cursor-pointer press-scale"
            >
              公众号
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? '关闭导航菜单' : '打开导航菜单'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#F5F5F7] text-[#1D1D1F] cursor-pointer press-scale"
            >
              {mobileOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Full-Width Edge-to-Edge Curtain Mega-Menu (Titles-Only Columns) */}
        <AnimatePresence>
          {activeCurtain && (
            <motion.div
              key={activeCurtain}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              className="hidden lg:block absolute left-0 right-0 top-full bg-white/98 backdrop-blur-2xl border-b border-black/[0.08] shadow-[0_24px_60px_rgba(0,0,0,0.08)] z-50"
            >
              <div className="max-w-[1320px] mx-auto px-8 py-12">
                {/* 1. 生活季刊 Curtain */}
                {activeCurtain === 'life' && (
                  <div className="grid grid-cols-12 divide-x divide-black/[0.07]">
                    <div className="col-span-4 pr-10 flex flex-col justify-between gap-8">
                      <div className="space-y-3">
                        <h3 className="font-editorial text-[26px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                          申椿生活季刊
                        </h3>
                        <p className="text-[14.5px] leading-[1.8] text-[#515154]">
                          {noWidow('在这里，好好生活。记录时代机制与普通人的日常。')}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-6">
                        <Link
                          to={SITE_CONFIG.urls.lifeHub}
                          onClick={closeImmediately}
                          className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#1F4E5F] hover:text-[#163A47] transition-colors group w-fit"
                        >
                          <span>概览</span>
                          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                        <a
                          href={SITE_CONFIG.urls.life}
                          target="_blank"
                          rel="noreferrer"
                          onClick={closeImmediately}
                          className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#1D1D1F] hover:text-[#1F4E5F] transition-colors group w-fit"
                        >
                          <span>前往季刊</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    <div className="col-span-4 px-10 space-y-2.5">
                      <div className="text-[12px] font-medium text-[#6E6E73] mb-3">
                        近期卷号
                      </div>
                      {[
                        { label: '总第 04 期：波动中的落脚点', id: '2026-winter' },
                        { label: '总第 03 期：安顿与注意力', id: '2026-autumn' },
                        { label: '总第 02 期：高度、速度与边界', id: '2026-summer' },
                        { label: '总第 01 期：风起与账本', id: '2026-spring' },
                      ].map((iss) => (
                        <a
                          key={iss.id}
                          href={`${SITE_CONFIG.urls.life}issues/${iss.id}`}
                          target="_blank"
                          rel="noreferrer"
                          onClick={closeImmediately}
                          className={linkRowClass}
                        >
                          <span className="font-editorial text-[17px] font-semibold">{iss.label}</span>
                          <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F] transition-colors" aria-hidden="true" />
                        </a>
                      ))}
                    </div>

                    <div className="col-span-4 pl-10 space-y-1.5">
                      <div className="text-[12px] font-medium text-[#6E6E73] mb-3">
                        栏目
                      </div>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                        {[
                          { label: '封面故事', id: 'cover' },
                          { label: '社会', id: 'society' },
                          { label: '经济', id: 'economy' },
                          { label: '文化', id: 'culture' },
                          { label: '生活', id: 'living' },
                          { label: '特刊', id: 'special' },
                        ].map((sec) => (
                          <a
                            key={sec.id}
                            href={`${SITE_CONFIG.urls.life}sections/${sec.id}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={closeImmediately}
                            className={linkRowClass}
                          >
                            <span className="font-editorial text-[17.5px] font-semibold">{sec.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#6E6E73] group-hover:text-[#1F4E5F] transition-colors" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. 经济学研究 Curtain */}
                {activeCurtain === 'econ' && (
                  <div className="grid grid-cols-12 divide-x divide-black/[0.07]">
                    <div className="col-span-3 pr-8 flex flex-col justify-between gap-8">
                      <div className="space-y-3">
                        <h3 className="font-editorial text-[26px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                          经济学研究
                        </h3>
                        <p className="text-[14.5px] leading-[1.8] text-[#515154]">
                          {noWidow('回到原典与识别，为严肃研究留出清晰底稿。')}
                        </p>
                      </div>
                      <Link
                        to={SITE_CONFIG.urls.econHub}
                        onClick={closeImmediately}
                        className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#1F4E5F] hover:text-[#163A47] transition-colors group w-fit"
                      >
                        <span>概览</span>
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="col-span-3 px-8 space-y-2">
                      <div className="text-[12px] font-medium text-[#6E6E73] mb-3">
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
                        <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F]" aria-hidden="true" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.ume}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">理解现代经济学</span>
                        <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F]" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="col-span-3 px-8 space-y-2">
                      <div className="text-[12px] font-medium text-[#6E6E73] mb-3">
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
                        <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F]" aria-hidden="true" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.methods}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">实证研究方法</span>
                        <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F]" aria-hidden="true" />
                      </a>
                      <Link
                        to="/frontier"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">经济学前沿</span>
                        <ChevronRight className="w-4 h-4 text-[#6E6E73] opacity-0 group-hover:opacity-100 group-hover:text-[#1F4E5F] transition-opacity" aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="col-span-3 pl-8 space-y-2">
                      <div className="text-[12px] font-medium text-[#6E6E73] mb-3">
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
                        <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F]" aria-hidden="true" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.nber}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">NBER 每周论文</span>
                        <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F]" aria-hidden="true" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.top5papers}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[17.5px] font-semibold">五大刊最新论文</span>
                        <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                {/* 3. 项目 Curtain */}
                {activeCurtain === 'projects' && (
                  <div className="grid grid-cols-12 divide-x divide-black/[0.07]">
                    <div className="col-span-4 pr-10 flex flex-col justify-between gap-8">
                      <div className="space-y-3">
                        <h3 className="font-editorial text-[26px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                          项目
                        </h3>
                        <p className="text-[14.5px] leading-[1.8] text-[#515154]">
                          {noWidow('把规则推演清楚，做成打开即用的趁手器物。')}
                        </p>
                      </div>
                      <Link
                        to={SITE_CONFIG.urls.projectsHub}
                        onClick={closeImmediately}
                        className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#1F4E5F] hover:text-[#163A47] transition-colors group w-fit"
                      >
                        <span>全部项目</span>
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="col-span-4 px-10 space-y-2.5">
                      <div className="text-[12px] font-medium text-[#6E6E73] mb-3">
                        医学参考
                      </div>
                      <a
                        href={SITE_CONFIG.urls.med}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[18px] font-semibold">诊疗手册</span>
                        <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F] transition-colors" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="col-span-4 pl-10 space-y-2.5">
                      <div className="text-[12px] font-medium text-[#6E6E73] mb-3">
                        数术与物理
                      </div>
                      <a
                        href={SITE_CONFIG.urls.liuren}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[18px] font-semibold">小六壬</span>
                        <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F] transition-colors" aria-hidden="true" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.liuyao}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[18px] font-semibold">六爻排盘</span>
                        <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F] transition-colors" aria-hidden="true" />
                      </a>
                      <a
                        href={SITE_CONFIG.urls.cuelab}
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeImmediately}
                        className={linkRowClass}
                      >
                        <span className="font-editorial text-[18px] font-semibold">台球物理实验室</span>
                        <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F] transition-colors" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                {/* 4. 随笔 Curtain */}
                {activeCurtain === 'blogs' && (
                  <div className="grid grid-cols-12 gap-12">
                    <div className="col-span-5 space-y-2">
                      <div className="text-[12px] font-medium text-[#6E6E73] mb-3">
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
                              className="group flex items-center justify-between py-1.5 text-[19px] font-editorial font-semibold text-[#1D1D1F] hover:text-[#1F4E5F] transition-colors"
                            >
                              <span>{col.label}</span>
                              <span className="w-1.5 h-1.5 rounded-full bg-[#1F4E5F] opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <div className="col-span-7 pl-12 border-l border-black/[0.07] space-y-3">
                      <div className="text-[12px] font-medium text-[#6E6E73] mb-3">
                        近期代表作
                      </div>
                      <div className="divide-y divide-black/[0.06]">
                        {FEATURED_BLOGS.map((post) => (
                          <Link
                            key={post.slug}
                            to={`/blogs/${post.slug}`}
                            onClick={closeImmediately}
                            className="group flex items-baseline justify-between gap-6 py-3.5 hover:text-[#1F4E5F] transition-colors"
                          >
                            <span className="font-editorial text-[17px] font-semibold">
                              {post.title}
                            </span>
                            <span className="font-mono-tab text-[12.5px] text-[#6E6E73] shrink-0">
                              {post.date}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. 关于 Curtain */}
                {activeCurtain === 'about' && (
                  <div className="grid grid-cols-12 gap-12">
                    <div className="col-span-5 space-y-2">
                      <div className="text-[12px] font-medium text-[#6E6E73] mb-3">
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
                          className="group flex items-center justify-between py-2 text-[19px] font-editorial font-semibold text-[#1D1D1F] hover:text-[#1F4E5F] transition-colors"
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="w-4 h-4 text-[#6E6E73] opacity-0 group-hover:opacity-100 group-hover:text-[#1F4E5F] transition-opacity" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>

                    <div className="col-span-7 pl-12 border-l border-black/[0.07] space-y-2">
                      <div className="text-[12px] font-medium text-[#6E6E73] mb-3">
                        联络与交流
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          closeImmediately();
                          onOpenFeedback();
                        }}
                        className="w-full text-left flex items-center justify-between py-2 text-[17.5px] font-editorial font-semibold text-[#1D1D1F] hover:text-[#1F4E5F] transition-colors cursor-pointer"
                      >
                        <span>意见与勘误反馈</span>
                        <ChevronRight className="w-4 h-4 text-[#6E6E73]" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          closeImmediately();
                          onOpenWechat();
                        }}
                        className="w-full text-left flex items-center justify-between py-2 text-[17.5px] font-editorial font-semibold text-[#1D1D1F] hover:text-[#1F4E5F] transition-colors cursor-pointer"
                      >
                        <span>微信公众号：申椿</span>
                        <ChevronRight className="w-4 h-4 text-[#6E6E73]" aria-hidden="true" />
                      </button>
                      {SITE_CONFIG.contactEmail && (
                        <a
                          href={`mailto:${SITE_CONFIG.contactEmail}`}
                          onClick={closeImmediately}
                          className="flex items-center justify-between py-2 text-[16px] font-mono-tab text-[#515154] hover:text-[#1F4E5F] transition-colors"
                        >
                          <span>{SITE_CONFIG.contactEmail}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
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
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="lg:hidden overflow-hidden border-t border-black/[0.06] bg-white"
            >
              <div className="px-5 py-5 space-y-5">
                <div className="divide-y divide-black/[0.06]">
                  <Link
                    to={SITE_CONFIG.urls.lifeHub}
                    className="flex items-center justify-between py-3.5 font-editorial text-[17px] font-semibold text-[#1D1D1F]"
                  >
                    <span>生活季刊</span>
                    <ChevronRight className="w-4 h-4 text-[#6E6E73]" aria-hidden="true" />
                  </Link>
                  <Link
                    to={SITE_CONFIG.urls.econHub}
                    className="flex items-center justify-between py-3.5 font-editorial text-[17px] font-semibold text-[#1D1D1F]"
                  >
                    <span>经济学研究</span>
                    <ChevronRight className="w-4 h-4 text-[#6E6E73]" aria-hidden="true" />
                  </Link>
                  <Link
                    to={SITE_CONFIG.urls.projectsHub}
                    className="flex items-center justify-between py-3.5 font-editorial text-[17px] font-semibold text-[#1D1D1F]"
                  >
                    <span>项目</span>
                    <ChevronRight className="w-4 h-4 text-[#6E6E73]" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/blogs"
                    className="flex items-center justify-between py-3.5 font-editorial text-[17px] font-semibold text-[#1D1D1F]"
                  >
                    <span>随笔</span>
                    <ChevronRight className="w-4 h-4 text-[#6E6E73]" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/about"
                    className="flex items-center justify-between py-3.5 font-editorial text-[17px] font-semibold text-[#1D1D1F]"
                  >
                    <span>关于申椿</span>
                    <ChevronRight className="w-4 h-4 text-[#6E6E73]" aria-hidden="true" />
                  </Link>
                </div>

                <div className="flex items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenFeedback();
                    }}
                    className="flex-1 py-2.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-[13.5px] font-medium cursor-pointer press-scale"
                  >
                    联系反馈
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenWechat();
                    }}
                    className="flex-1 py-2.5 rounded-full bg-[#1D1D1F] text-white text-[13.5px] font-medium cursor-pointer press-scale"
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
            className="hidden lg:block fixed inset-0 top-14 z-30 bg-black/20 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>
    </>
  );
}
