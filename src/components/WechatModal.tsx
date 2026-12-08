import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface WechatModalProps {
  open: boolean;
  onClose: () => void;
}

export function WechatModal({ open, onClose }: WechatModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const copyId = () => {
    navigator.clipboard?.writeText('sencium').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 overscroll-contain"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="关注申椿微信公众号"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white text-[#1D1D1F] shadow-[0_24px_64px_rgba(0,0,0,0.18)] ring-1 ring-black/[0.06] overflow-hidden"
          >
            <div className="p-6 sm:p-7 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[12.5px] font-medium text-[#1F4E5F]">
                    微信公众号
                  </div>
                  <h3 className="font-editorial text-[24px] font-bold tracking-[-0.02em] mt-1">
                    关注「申椿」公众号
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors cursor-pointer press-scale"
                  aria-label="关闭"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="rounded-xl overflow-hidden bg-[#0B0C0E]">
                <img
                  src="/wechat-sencium.png"
                  alt="申椿 Sencium 微信公众号二维码名片"
                  className="w-full h-auto block"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <p className="text-[13.5px] text-[#515154]">
                  微信搜索 <strong className="text-[#1D1D1F]">申椿</strong> 或微信号{' '}
                  <span className="font-mono-tab text-[#1D1D1F]">sencium</span>
                </p>
                <button
                  type="button"
                  onClick={copyId}
                  className="press-scale inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-[13px] font-medium cursor-pointer hover:bg-[#333336] transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{copied ? '已复制 sencium' : '复制微信号'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
