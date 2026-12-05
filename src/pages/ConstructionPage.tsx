import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ChunBreezeCanvas } from '../components/ChunBreezeCanvas';
import { SenciumMark } from '../components/SenciumMark';

interface ConstructionPageProps {
  onOpenWechat: () => void;
}

export function ConstructionPage({ onOpenWechat }: ConstructionPageProps) {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#0E1013] text-[#FAF9F5]">
      <ChunBreezeCanvas
        src="/images/hero-chun-tree.jpg"
        alt="微风中的大椿树影"
        className="absolute inset-0 w-full h-full"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(12,14,18,0.42) 0%, rgba(12,14,18,0.34) 38%, rgba(12,14,18,0.78) 76%, rgba(12,14,18,0.94) 100%)',
        }}
      />

      {/* Minimal Top Bar */}
      <header className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 h-[76px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <SenciumMark className="h-7 w-7 text-[#FAF9F5]" />
          <div className="flex items-baseline gap-2">
            <span className="font-editorial text-[20px] font-bold tracking-[-0.02em]">
              申椿
            </span>
            <span className="font-display-en text-[14px] tracking-[0.22em] uppercase text-[#FAF9F5]/75 hidden sm:inline">
              SENCIUM
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-sm font-mono-tab text-[11.5px] tracking-wider text-[#FAF9F5]/80">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C96442] animate-pulse" />
            站点重构中
          </span>
          <button
            type="button"
            onClick={onOpenWechat}
            className="px-4 py-1.5 rounded-full bg-[#FAF9F5] text-[#141413] text-[13px] font-medium hover:bg-[#EAE6DC] transition-colors cursor-pointer"
          >
            公众号
          </button>
        </div>
      </header>

      {/* Main Editorial Curtain Message */}
      <main className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 py-14 sm:py-20 mt-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-6"
        >
          <div className="inline-flex items-center gap-2.5 font-mono-tab text-[12px] tracking-[0.2em] uppercase text-[#E89578]">
            <span>SENCIUM.ORG · UNDER RECONSTRUCTION</span>
          </div>

          <h1 className="font-editorial text-[clamp(24px,4.2vw,52px)] font-bold leading-[1.22] tracking-[-0.015em] text-[#FAF9F5] sm:whitespace-nowrap">
            椿，一种生长迅速而无用的树木。
          </h1>

          <p className="text-[15.5px] sm:text-[16.5px] leading-[1.85] text-[#FAF9F5]/82 max-w-2xl">
            申椿网站正在进行全新架构改版，重整「岁年春秋 SenLife」与「经济学研究 SenEcon」双线产品及开放学堂体系。改版期间部分栏目暂缓开放，最新文章与日常交流欢迎关注微信公众号「申椿」。
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenWechat}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF9F5] text-[#141413] text-[14px] font-medium hover:bg-[#EAE6DC] transition-colors cursor-pointer"
            >
              关注「申椿」微信公众号
            </button>
            <Link
              to="/notes/2026-11-29-health-economics-thirty-years"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-[#FAF9F5] text-[14px] font-medium hover:bg-white/10 transition-colors"
            >
              先行阅读：《如此健康三十年》 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </main>

      {/* Subtle Bottom Strip */}
      <footer className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 pb-8 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#FAF9F5]/55">
        <span className="font-editorial">
          「纵浪大化中，不喜亦不惧。应尽便须尽，无复独多虑。」
        </span>
        <span className="font-mono-tab tracking-wider">© 2026 SENCIUM.ORG</span>
      </footer>
    </div>
  );
}

export default ConstructionPage;
