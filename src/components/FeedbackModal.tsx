import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, MessageSquare, QrCode, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface FeedbackModalProps {
  open: boolean;
  onClose: () => void;
  onOpenWechat: () => void;
}

const FEEDBACK_TYPES = [
  { id: 'errata', label: '教材与随笔勘误' },
  { id: 'product', label: '诊疗手册与工具建议' },
  { id: 'academic', label: '研究合作与交流' },
] as const;

export function FeedbackModal({ open, onClose, onOpenWechat }: FeedbackModalProps) {
  const [topic, setTopic] = useState<string>('errata');
  const [pageRef, setPageRef] = useState('');
  const [content, setContent] = useState('');
  const [copiedFeedback, setCopiedFeedback] = useState(false);
  const [copiedWechat, setCopiedWechat] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
    setPageRef(window.location.pathname);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleCopyFormatted = () => {
    const label = FEEDBACK_TYPES.find((t) => t.id === topic)?.label ?? '反馈';
    const text = `【申椿 Sencium · ${label}】\n涉及页面：${pageRef || '/'}\n具体说明：${content.trim() || '（请补充详情）'}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedFeedback(true);
    setTimeout(() => setCopiedFeedback(false), 2000);
  };

  const handleCopyWechat = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.wechatId).catch(() => {});
    setCopiedWechat(true);
    setTimeout(() => setCopiedWechat(false), 1800);
  };

  const handleCopyEmail = () => {
    if (!SITE_CONFIG.contactEmail) return;
    navigator.clipboard?.writeText(SITE_CONFIG.contactEmail).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const hasEmail = Boolean(SITE_CONFIG.contactEmail);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0B0F14]/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="feedback-modal-title"
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[#FAF9F5] text-[#141413] border border-[#141413]/15 shadow-2xl overflow-hidden"
          >
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#141413]/10">
                <div>
                  <h2 id="feedback-modal-title" className="font-editorial text-[24px] font-bold">
                    联系与反馈
                  </h2>
                  <p className="text-[13.5px] text-[#575652] mt-1">
                    欢迎提交教材勘误、词条补充或研究交流建议。
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full text-[#7A7872] hover:text-[#141413] hover:bg-[#141413]/5 transition-colors cursor-pointer"
                  aria-label="关闭窗口"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Contact Channels */}
              <div className={`grid grid-cols-1 ${hasEmail ? 'sm:grid-cols-2' : ''} gap-3.5`}>
                <div className="rounded-xl bg-[#F0EFEA] border border-[#141413]/8 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[12px] text-[#575652]">
                      <QrCode className="w-3.5 h-3.5 text-[#C96442]" />
                      <span>微信公众号</span>
                    </div>
                    <div className="font-editorial text-[16px] font-bold">
                      {SITE_CONFIG.wechatName} · <span className="font-mono-tab text-[14px] font-normal">{SITE_CONFIG.wechatId}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyWechat}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#141413] text-[#FAF9F5] text-[12px] font-medium cursor-pointer hover:opacity-88"
                    >
                      {copiedWechat ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedWechat ? '已复制' : '复制微信号'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenWechat();
                      }}
                      className="px-3 py-1.5 rounded-full border border-[#141413]/20 text-[12px] font-medium hover:bg-black/5 cursor-pointer"
                    >
                      二维码
                    </button>
                  </div>
                </div>

                {hasEmail && (
                  <div className="rounded-xl bg-[#F0EFEA] border border-[#141413]/8 p-4 flex flex-col justify-between gap-3">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-[12px] text-[#575652]">
                        <Mail className="w-3.5 h-3.5 text-[#C96442]" />
                        <span>电子邮箱</span>
                      </div>
                      <div className="font-mono-tab text-[14px] font-semibold text-[#141413] break-all">
                        {SITE_CONFIG.contactEmail}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <a
                        href={`mailto:${SITE_CONFIG.contactEmail}`}
                        className="px-3 py-1.5 rounded-full bg-[#141413] text-[#FAF9F5] text-[12px] font-medium"
                      >
                        发送邮件
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="px-3 py-1.5 rounded-full border border-[#141413]/20 text-[12px] font-medium cursor-pointer"
                      >
                        {copiedEmail ? '已复制' : '复制'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Structured Feedback Composer */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#141413]">
                    <MessageSquare className="w-3.5 h-3.5 text-[#C96442]" />
                    填写反馈便签
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {FEEDBACK_TYPES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTopic(t.id)}
                      className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
                        topic === t.id
                          ? 'bg-[#141413] text-[#FAF9F5]'
                          : 'bg-[#F0EFEA] text-[#575652] hover:text-[#141413]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={pageRef}
                  onChange={(e) => setPageRef(e.target.value)}
                  placeholder="涉及的文章或章节"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F0EFEA] border border-[#141413]/10 text-[13.5px] focus:outline-none focus:border-[#141413]/35"
                />

                <textarea
                  rows={3}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="简要写下你的勘误、建议或想交流的问题..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F0EFEA] border border-[#141413]/10 text-[13.5px] leading-relaxed focus:outline-none focus:border-[#141413]/35 resize-none"
                />

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyFormatted}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#141413] text-[#FAF9F5] text-[13px] font-medium hover:opacity-88 transition-opacity cursor-pointer"
                  >
                    {copiedFeedback ? <Check className="w-3.5 h-3.5 text-[#A7D7B8]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedFeedback ? '已复制，可发送至公众号' : '复制反馈内容'}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
