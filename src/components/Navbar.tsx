import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import {
  ABOUT_NAV_GROUP,
  LEFT_NAV_GROUPS,
  RESEARCH_NAV_GROUP,
  type NavGroup,
} from '../data/senciumData';
import { SenciumMark } from './SenciumMark';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenWechat: () => void;
}

export function Navbar({ onOpenSearch, onOpenWechat }: NavbarProps) {
  const { pathname } = useLocation();
  const isNocturnal = pathname === '/si';

  const adaptiveMarkColor =
    pathname === '/si'
      ? 'text-[#EDECE7]'
      : pathname === '/sheng'
      ? 'text-[#2D5242]'
      : pathname === '/lao'
      ? 'text-[#5E4427]'
      : pathname === '/bing'
      ? 'text-[#1A464E]'
      : 'text-[#141413]';
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 14);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setOpenKey(null);
    setMobileOpen(false);
  }, [pathname]);

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenKey(null), 130);
  };

  const cancelClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  };

  const pillBase = isNocturnal
    ? 'bg-white/[0.06] text-[#EDECE7] hover:bg-white/[0.12] border border-white/10'
    : 'bg-[#F0EFE9] text-[#141413] hover:bg-[#E7E4DC] border border-[#141413]/[0.06]';

  const activePill = isNocturnal
    ? 'bg-[#EDECE7] text-[#0B0F14] border border-[#EDECE7]'
    : 'bg-[#141413] text-[#FAF9F5] border border-[#141413]';

  const renderDropdownGroup = (group: NavGroup, align: 'left' | 'right') => {
    const isOpen = openKey === group.key;
    const isCurrent = pathname === group.to;

    return (
      <div
        key={group.key}
        className="relative"
        onMouseEnter={() => {
          cancelClose();
          setOpenKey(group.key);
        }}
        onMouseLeave={scheduleClose}
      >
        <div className="flex items-center">
          <Link
            to={group.to}
            onClick={() => setOpenKey(null)}
            className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[13px] transition-colors ${
              isCurrent ? activePill : pillBase
            }`}
          >
            <span className="font-medium">{group.label}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 opacity-65 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </Link>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              className={`absolute top-full mt-2.5 w-[372px] rounded-2xl p-2 shadow-2xl border backdrop-blur-xl z-50 ${
                align === 'right' ? 'right-0' : 'left-0'
              } ${
                isNocturnal
                  ? 'bg-[#141920]/95 border-white/12 text-[#EDECE7]'
                  : 'bg-[#FAF9F5]/98 border-[#141413]/12 text-[#141413]'
              }`}
            >
              <div className="space-y-0.5">
                {group.items.map((sub) => {
                  const isExternal = sub.to.startsWith('http');
                  const itemClass = `block rounded-xl px-3.5 py-2.5 transition-colors ${
                    isNocturnal ? 'hover:bg-white/[0.06]' : 'hover:bg-[#F0EFEA]'
                  }`;
                  const inner = (
                    <>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-editorial text-[14px] font-semibold whitespace-nowrap">
                          {sub.label}
                          {isExternal && <span className="ml-1 text-[11px] opacity-55">↗</span>}
                        </span>
                        <span
                          className={`font-mono-tab text-[11px] uppercase tracking-wider truncate ${
                            isNocturnal ? 'text-[#9E9B93]' : 'text-[#7A7872]'
                          }`}
                        >
                          {sub.en}
                        </span>
                      </div>
                      <p
                        className={`text-[12px] leading-relaxed mt-0.5 ${
                          isNocturnal ? 'text-[#B8B4AA]' : 'text-[#575652]'
                        }`}
                      >
                        {sub.desc}
                      </p>
                    </>
                  );
                  return isExternal ? (
                    <a
                      key={`${sub.label}-${sub.to}`}
                      href={sub.to}
                      target={LEFT_NAV_GROUPS.includes(group) ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      onClick={() => setOpenKey(null)}
                      className={itemClass}
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link
                      key={`${sub.label}-${sub.to}`}
                      to={sub.to}
                      onClick={() => setOpenKey(null)}
                      className={itemClass}
                    >
                      {inner}
                    </Link>
                  );
                })}
              </div>
              <div
                className={`mt-1.5 pt-2 px-3.5 pb-1.5 border-t flex items-center justify-between text-[12px] ${
                  isNocturnal ? 'border-white/10 text-[#9E9B93]' : 'border-[#141413]/8 text-[#7A7872]'
                }`}
              >
                <span>进入「{group.label}」频道</span>
                <Link
                  to={group.to}
                  onClick={() => setOpenKey(null)}
                  className="text-[#C96442] font-medium hover:underline"
                >
                  全部内容 →
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 backdrop-blur-md ${
        isNocturnal
          ? 'bg-[#0B0F14]/88 text-[#EDECE7]'
          : 'bg-[#FAF9F5]/90 text-[#141413]'
      } ${
        scrolled
          ? isNocturnal
            ? 'border-b border-white/10'
            : 'border-b border-[#141413]/10'
          : 'border-b border-transparent'
      }`}
    >
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 h-[74px] flex items-center justify-between gap-4">
        {/* Left: 生 老 病 死 */}
        <nav className="hidden lg:flex items-center gap-2 flex-1" aria-label="生命四题导航">
          {LEFT_NAV_GROUPS.map((g) => renderDropdownGroup(g, 'left'))}
        </nav>

        {/* Mobile Left Hamburger */}
        <div className="flex lg:hidden items-center gap-2 flex-1">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="打开导航菜单"
            className={`p-2 rounded-full ${pillBase}`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Center: Adaptive Sencium Vertical Seal + Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 group no-underline"
          aria-label="申椿 Sencium 首页"
        >
          <SenciumMark
            className={`h-7 w-7 transition-all duration-300 group-hover:scale-105 ${adaptiveMarkColor}`}
          />
          <div className="flex items-baseline gap-2">
            <span className="font-editorial text-[20px] font-bold tracking-[-0.02em]">
              申椿
            </span>
            <span
              className={`font-display-en text-[15px] tracking-[0.22em] uppercase hidden sm:inline ${
                isNocturnal ? 'text-[#EDECE7]/75' : 'text-[#141413]/65'
              }`}
            >
              SENCIUM
            </span>
          </div>
        </Link>

        {/* Right: 经济学研究 · 新闻 · 关于 · 🔍 */}
        <div className="flex items-center justify-end gap-2 flex-1">
          <nav className="hidden lg:flex items-center gap-2" aria-label="研究与机构导航">
            {renderDropdownGroup(RESEARCH_NAV_GROUP, 'right')}
            <Link
              to="/notes"
              className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                pathname === '/notes' || pathname === '/blog' ? activePill : pillBase
              }`}
            >
              随笔
            </Link>
            {renderDropdownGroup(ABOUT_NAV_GROUP, 'right')}
          </nav>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="全局搜索"
            title="搜索 (⌘K / Ctrl+K)"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] transition-colors cursor-pointer ${pillBase}`}
          >
            <Search className="w-3.5 h-3.5" />
            <span className="font-mono-tab text-[12px] opacity-65 hidden xl:inline">⌘K</span>
          </button>

          <button
            type="button"
            onClick={onOpenWechat}
            className={`hidden sm:inline-flex px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-opacity cursor-pointer ${
              isNocturnal
                ? 'bg-[#EDECE7] text-[#0B0F14] hover:opacity-90'
                : 'bg-[#141413] text-[#FAF9F5] hover:opacity-88'
            }`}
          >
            公众号
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`lg:hidden overflow-hidden border-t ${
              isNocturnal
                ? 'bg-[#0B0F14] border-white/10 text-[#EDECE7]'
                : 'bg-[#FAF9F5] border-[#141413]/10 text-[#141413]'
            }`}
          >
            <div className="px-5 py-5 space-y-5">
              <div>
                <div className="font-mono-tab text-[12px] uppercase tracking-widest opacity-55 mb-2.5">
                  生活 · 衰老 · 病痛 · 死亡
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {LEFT_NAV_GROUPS.map((g) => (
                    <Link
                      key={g.key}
                      to={g.to}
                      className={`py-2.5 rounded-xl text-center font-editorial text-[15px] ${
                        pathname === g.to ? activePill : pillBase
                      }`}
                    >
                      <span className="font-medium">{g.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono-tab text-[12px] uppercase tracking-widest opacity-55 mb-2.5">
                  学术与机构
                </div>
                <div className="grid grid-cols-3 gap-2 text-[13px]">
                  <Link
                    to="/research"
                    className={`py-2.5 px-3 rounded-xl text-center font-medium ${
                      pathname === '/research' ? activePill : pillBase
                    }`}
                  >
                    经济学研究
                  </Link>
                  <Link
                    to="/notes"
                    className={`py-2.5 px-3 rounded-xl text-center font-medium ${
                      pathname === '/notes' || pathname === '/blog' ? activePill : pillBase
                    }`}
                  >
                    随笔
                  </Link>
                  <Link
                    to="/about"
                    className={`py-2.5 px-3 rounded-xl text-center font-medium ${
                      pathname === '/about' ? activePill : pillBase
                    }`}
                  >
                    关于
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
