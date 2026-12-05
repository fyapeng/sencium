import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Copy, QrCode, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { ArticleEntry } from '../data/senciumData';

interface ArticleSheetProps {
  entry: ArticleEntry | null;
  onClose: () => void;
  onOpenWechat: () => void;
}

export function ArticleSheet({ entry, onClose, onOpenWechat }: ArticleSheetProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!entry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [entry, onClose]);

  const copyCitation = () => {
    if (!entry) return;
    const cite = `${entry.author} (${entry.date.slice(0, 4)}). ${entry.title}. 申椿 (Sencium), https://sencium.org.`;
    navigator.clipboard?.writeText(cite).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <AnimatePresence>
      {entry && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0B0F14]/50 backdrop-blur-[2px] flex justify-end"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={entry.title}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl h-full overflow-y-auto bg-[#FAF9F5] text-[#141413] p-8 sm:p-10 border-l border-[#141413]/12 flex flex-col justify-between gap-8"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-5 border-b border-[#141413]/10">
                <span className="font-mono-tab text-[12px] tracking-[0.14em] uppercase text-[#C96442] font-medium">
                  {entry.catLabel} · SENCIUM
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1 text-[13px] text-[#575652] hover:text-[#141413] cursor-pointer"
                >
                  <span>关闭</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="font-mono-tab text-[13px] text-[#7A7872]">
                  {entry.date} · {entry.author}
                </div>
                <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold leading-[1.24] tracking-[-0.02em]">
                  {entry.title}
                </h2>
                <p className="text-[15.5px] leading-[1.78] text-[#575652] pt-1">
                  {entry.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-[#141413]/10 space-y-3">
                <div className="font-mono-tab text-[12px] tracking-[0.12em] uppercase text-[#7A7872]">
                  核心脉络与看点
                </div>
                <ul className="space-y-3 text-[15px] leading-[1.72] text-[#141413] list-disc pl-5">
                  {entry.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                {entry.externalUrl && (
                  <a
                    href={entry.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141413] text-[#FAF9F5] text-[13px] font-medium hover:opacity-88 transition-opacity"
                  >
                    阅读原文 <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {entry.routeLink && (
                  <Link
                    to={entry.routeLink}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#141413]/20 text-[13px] font-medium hover:bg-[#F0EFEA] transition-colors"
                  >
                    检索相关随笔 →
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenWechat();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F0EFEA] hover:bg-[#E5E2D8] text-[13px] font-medium cursor-pointer transition-colors"
                >
                  <QrCode className="w-3.5 h-3.5 text-[#C96442]" />
                  <span>前往「申椿」公众号查阅完整合集</span>
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-[#141413]/10 flex items-center justify-between text-[13px] text-[#7A7872]">
              <span className="font-mono-tab">sencium.org</span>
              <button
                type="button"
                onClick={copyCitation}
                className="inline-flex items-center gap-1.5 font-medium text-[#141413] hover:text-[#C96442] transition-colors cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? '已复制引用 ✓' : '复制引用信息'}</span>
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
