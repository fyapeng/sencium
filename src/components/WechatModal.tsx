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
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0B0F14]/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="关注申椿微信公众号"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#FAF9F5] text-[#141413] border border-[#141413]/15 shadow-2xl overflow-hidden"
          >
            <div className="p-6 sm:p-7 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono-tab text-[12px] tracking-[0.14em] uppercase text-[#C96442]">
                    WECHAT OFFICIAL ACCOUNT
                  </div>
                  <h3 className="font-editorial text-[24px] font-bold mt-1">
                    关注「申椿」微信公众号
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full text-[#7A7872] hover:text-[#141413] cursor-pointer"
                  aria-label="关闭"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl overflow-hidden border border-[#141413]/10 bg-[#0B0F14]">
                <img
                  src="/wechat-sencium.png"
                  alt="申椿 Sencium 微信公众号二维码名片"
                  className="w-full h-auto block"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <p className="text-[13px] text-[#575652]">
                  微信搜索 <strong>申椿</strong> 或微信号 <span className="font-mono-tab text-[#141413]">sencium</span>
                </p>
                <button
                  type="button"
                  onClick={copyId}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#141413] text-[#FAF9F5] text-[13px] font-medium cursor-pointer hover:opacity-88 transition-opacity"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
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
