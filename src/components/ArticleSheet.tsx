import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronRight, Copy, QrCode, X } from 'lucide-react';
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
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/35 backdrop-blur-sm flex justify-end overscroll-contain"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={entry.title}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl h-full overflow-y-auto overscroll-contain bg-white text-[#1D1D1F] p-8 sm:p-10 shadow-[-20px_0_60px_rgba(0,0,0,0.12)] flex flex-col justify-between gap-8"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-5 border-b border-black/[0.08]">
                <span className="text-[12.5px] font-semibold text-[#1F4E5F]">
                  {entry.catLabel}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] text-[#515154] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors cursor-pointer press-scale"
                >
                  <span>关闭</span>
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 font-mono-tab text-[12.5px] text-[#6E6E73]">
                  <span>{entry.date}</span>
                  <span>{entry.author}</span>
                </div>
                <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold leading-[1.24] tracking-[-0.02em] [text-wrap:balance]">
                  {entry.title}
                </h2>
                <p className="text-[15.5px] leading-[1.78] text-[#515154] pt-1">
                  {entry.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-black/[0.08] space-y-3">
                <div className="text-[12.5px] font-semibold text-[#6E6E73]">
                  核心脉络与看点
                </div>
                <ul className="space-y-3 text-[15px] leading-[1.75] text-[#1D1D1F] list-disc pl-5 marker:text-[#1F4E5F]">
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
                    className="press-scale inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-[13px] font-medium hover:bg-[#333336] transition-colors"
                  >
                    阅读原文 <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                {entry.routeLink && (
                  <Link
                    to={entry.routeLink}
                    onClick={onClose}
                    className="press-scale inline-flex items-center gap-1 px-4 py-2 rounded-full border border-black/[0.14] text-[13px] font-medium hover:bg-[#F5F5F7] transition-colors"
                  >
                    <span>检索相关随笔</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenWechat();
                  }}
                  className="press-scale inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[13px] font-medium cursor-pointer transition-colors"
                >
                  <QrCode className="w-3.5 h-3.5 text-[#1F4E5F]" aria-hidden="true" />
                  <span>前往「申椿」公众号查阅完整合集</span>
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-black/[0.08] flex items-center justify-between text-[13px] text-[#6E6E73]">
              <span className="font-mono-tab">sencium.org</span>
              <button
                type="button"
                onClick={copyCitation}
                className="inline-flex items-center gap-1.5 font-medium text-[#1D1D1F] hover:text-[#1F4E5F] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#1F4E5F]" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{copied ? '已复制引用' : '复制引用信息'}</span>
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
