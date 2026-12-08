import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check, Copy, Mail, MessageSquare, QrCode, Send, ShieldCheck, X } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { FEEDBACK_TOPICS, type FeedbackTopic } from '../server/feedbackCore';

interface FeedbackModalProps {
  open: boolean;
  onClose: () => void;
  onOpenWechat: () => void;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          action?: string;
          theme?: 'light' | 'dark' | 'auto';
          appearance?: 'always' | 'execute' | 'interaction-only';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        },
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

const TURNSTILE_TEST_SITEKEY = '1x00000000000000000000AA';
const TURNSTILE_SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

export function FeedbackModal({ open, onClose, onOpenWechat }: FeedbackModalProps) {
  const [topic, setTopic] = useState<FeedbackTopic>('errata');
  const [pageRef, setPageRef] = useState('');
  const [content, setContent] = useState('');
  const [contact, setContact] = useState('');
  const [website, setWebsite] = useState('');
  const [contentTouched, setContentTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    topicLabel: string;
    mode?: string;
  } | null>(null);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileUnavailable, setTurnstileUnavailable] = useState(false);
  const [copiedFeedback, setCopiedFeedback] = useState(false);
  const [copiedWechat, setCopiedWechat] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const openedAtRef = useRef<number>(Date.now());
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const turnstileBoxRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const pageInputId = useId();
  const contentInputId = useId();
  const contentErrorId = useId();
  const contactInputId = useId();
  const honeypotId = useId();

  const isLocalHost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  const activeSiteKey = SITE_CONFIG.turnstileSiteKey || (isLocalHost ? TURNSTILE_TEST_SITEKEY : '');

  useEffect(() => {
    if (!open) return;
    openedAtRef.current = Date.now();
    setPageRef(window.location.pathname + window.location.hash);
    setSubmitError('');
    setReceipt(null);
    setContentTouched(false);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || receipt || !activeSiteKey) return;
    let cancelled = false;

    const mountWidget = () => {
      if (cancelled || !turnstileBoxRef.current || !window.turnstile) return;
      if (widgetIdRef.current) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // ignore
        }
        widgetIdRef.current = null;
      }
      widgetIdRef.current = window.turnstile.render(turnstileBoxRef.current, {
        sitekey: activeSiteKey,
        action: 'feedback',
        theme: 'light',
        appearance: 'interaction-only',
        callback: (token) => {
          if (!cancelled) setTurnstileToken(token);
        },
        'expired-callback': () => {
          if (!cancelled) setTurnstileToken('');
        },
        'error-callback': () => {
          if (!cancelled) {
            setTurnstileToken('');
            setTurnstileUnavailable(true);
          }
        },
      });
    };

    if (window.turnstile) {
      mountWidget();
    } else {
      let script = document.querySelector<HTMLScriptElement>(
        `script[src="${TURNSTILE_SCRIPT_SRC}"]`,
      );
      if (!script) {
        script = document.createElement('script');
        script.src = TURNSTILE_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      const onLoad = () => mountWidget();
      const onError = () => {
        if (!cancelled) setTurnstileUnavailable(true);
      };
      script.addEventListener('load', onLoad, { once: true });
      script.addEventListener('error', onError, { once: true });
    }

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // ignore
        }
        widgetIdRef.current = null;
      }
    };
  }, [open, receipt, activeSiteKey]);

  const trimmedContent = content.trim();
  const contentError =
    contentTouched && trimmedContent.length < 4 ? '请至少填写 4 个字的说明或建议。' : '';

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setContentTouched(true);
    setSubmitError('');

    if (trimmedContent.length < 4) {
      contentRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          pageRef: pageRef.trim() || '/',
          content: trimmedContent,
          contact: contact.trim(),
          website,
          elapsedMs: Date.now() - openedAtRef.current,
          cfTurnstileResponse: turnstileToken || (turnstileUnavailable && isLocalHost ? 'LOCAL-PREVIEW' : ''),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        mode?: string;
      };

      if (!response.ok || !payload.ok) {
        setSubmitError(
          payload.error || '发送未成功，请稍后重试，或点击左下角「仅复制文本」通过公众号发给我们。',
        );
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current);
          setTurnstileToken('');
        }
        return;
      }

      const topicLabel = FEEDBACK_TOPICS.find((t) => t.id === topic)?.label ?? '反馈';
      setReceipt({
        referenceId: payload.referenceId || 'FB-RECEIVED',
        topicLabel,
        mode: payload.mode,
      });
      setContent('');
      setContentTouched(false);
    } catch {
      setSubmitError('网络连接失败，请稍后重试或复制文本通过公众号发送。');
    } finally {
      setSubmitting(false);
    }
  };

  const handleTextareaKeyDown = (e: ReactKeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  };

  const handleCopyFormatted = () => {
    const label = FEEDBACK_TOPICS.find((t) => t.id === topic)?.label ?? '反馈';
    const text = `【申椿 Sencium · ${label}】\n涉及页面：${pageRef || '/'}\n具体说明：${trimmedContent || '（请补充详情）'}${contact.trim() ? `\n回信方式：${contact.trim()}` : ''}`;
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
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 overscroll-contain"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="feedback-modal-title"
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-white text-[#1D1D1F] shadow-[0_24px_64px_rgba(0,0,0,0.18)] ring-1 ring-black/[0.06] overflow-hidden max-h-[92vh] overflow-y-auto overscroll-contain"
          >
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-black/[0.08]">
                <div>
                  <h2 id="feedback-modal-title" className="font-editorial text-[24px] font-bold tracking-[-0.02em]">
                    联系与反馈
                  </h2>
                  <p className="text-[13.5px] text-[#515154] mt-1">
                    欢迎直接提交教材勘误、词条补充或研究交流建议。
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors cursor-pointer press-scale"
                  aria-label="关闭窗口"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Contact Channels */}
              <div className={`grid grid-cols-1 ${hasEmail ? 'sm:grid-cols-2' : ''} gap-3.5`}>
                <div
                  className={`rounded-xl bg-[#F5F5F7] p-3.5 flex flex-col justify-between gap-2.5 ${
                    hasEmail ? '' : 'sm:flex-row sm:items-center sm:gap-3'
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-[12px] text-[#515154] whitespace-nowrap">
                      <QrCode className="w-3.5 h-3.5 text-[#1F4E5F] shrink-0" aria-hidden="true" />
                      <span>微信公众号</span>
                    </div>
                    <div className="font-editorial text-[15px] font-bold leading-snug flex items-baseline gap-2">
                      <span>{SITE_CONFIG.wechatName}</span>
                      <span className="font-mono-tab text-[13px] font-normal text-[#6E6E73]">
                        {SITE_CONFIG.wechatId}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyWechat}
                      className="press-scale inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1D1D1F] text-white text-[12px] font-medium whitespace-nowrap cursor-pointer hover:bg-[#333336] transition-colors"
                    >
                      {copiedWechat ? <Check className="w-3 h-3" aria-hidden="true" /> : <Copy className="w-3 h-3" aria-hidden="true" />}
                      <span>{copiedWechat ? '已复制' : '复制微信号'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenWechat();
                      }}
                      className="press-scale px-3 py-1.5 rounded-full bg-white text-[#1D1D1F] text-[12px] font-medium whitespace-nowrap hover:bg-[#E8E8ED] transition-colors cursor-pointer"
                    >
                      二维码
                    </button>
                  </div>
                </div>

                {hasEmail && (
                  <div className="rounded-xl bg-[#F5F5F7] p-3.5 flex flex-col justify-between gap-2.5">
                    <div className="space-y-0.5 min-w-0">
                      <div className="inline-flex items-center gap-1.5 text-[12px] text-[#515154] whitespace-nowrap">
                        <Mail className="w-3.5 h-3.5 text-[#1F4E5F] shrink-0" aria-hidden="true" />
                        <span>电子邮箱</span>
                      </div>
                      <div className="font-mono-tab text-[13.5px] font-semibold leading-snug text-[#1D1D1F] break-all">
                        {SITE_CONFIG.contactEmail}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${SITE_CONFIG.contactEmail}`}
                        className="press-scale px-3 py-1.5 rounded-full bg-[#1D1D1F] text-white text-[12px] font-medium whitespace-nowrap hover:bg-[#333336] transition-colors"
                      >
                        发送邮件
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="press-scale px-3 py-1.5 rounded-full bg-white text-[#1D1D1F] text-[12px] font-medium whitespace-nowrap hover:bg-[#E8E8ED] transition-colors cursor-pointer"
                      >
                        {copiedEmail ? '已复制' : '复制'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {receipt ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl bg-[#EEF4F2] border border-[#1F4E5F]/20 p-5 space-y-3"
                >
                  <div className="flex items-center gap-2 text-[#163A47] font-editorial text-[19px] font-bold">
                    <Check className="w-5 h-5" aria-hidden="true" />
                    <span>反馈已收到</span>
                  </div>
                  <p className="text-[13.5px] text-[#28424B] leading-relaxed">
                    已归档为「{receipt.topicLabel}」（编号{' '}
                    <span className="font-mono-tab font-semibold">{receipt.referenceId}</span>
                    ）。感谢你的勘误或建议，若留有回信方式将在阅后回复。
                  </p>
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        openedAtRef.current = Date.now();
                      }}
                      className="press-scale px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-[12.5px] font-medium cursor-pointer hover:bg-[#333336]"
                    >
                      再写一条
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="press-scale px-4 py-2 rounded-full bg-white text-[#1D1D1F] text-[12.5px] font-medium cursor-pointer hover:bg-[#F5F5F7]"
                    >
                      关闭
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  method="POST"
                  action="/api/feedback"
                  noValidate
                  onSubmit={handleSubmit}
                  className="space-y-4 pt-1"
                >
                  <fieldset className="space-y-2 border-0 p-0 m-0">
                    <legend className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1D1D1F]">
                      <MessageSquare className="w-3.5 h-3.5 text-[#1F4E5F]" aria-hidden="true" />
                      <span>反馈类别</span>
                    </legend>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {FEEDBACK_TOPICS.map((t) => {
                        const checked = topic === t.id;
                        return (
                          <label
                            key={t.id}
                            className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer select-none ${
                              checked
                                ? 'bg-[#1D1D1F] text-white'
                                : 'bg-[#F5F5F7] text-[#515154] hover:text-[#1D1D1F] hover:bg-[#EBEBF0]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="topic"
                              value={t.id}
                              checked={checked}
                              onChange={() => setTopic(t.id)}
                              className="sr-only"
                            />
                            {t.label}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="space-y-1.5">
                    <label
                      htmlFor={pageInputId}
                      className="block text-[12.5px] font-medium text-[#515154]"
                    >
                      涉及页面或章节
                    </label>
                    <input
                      id={pageInputId}
                      name="pageRef"
                      type="text"
                      maxLength={240}
                      autoComplete="off"
                      value={pageRef}
                      onChange={(e) => setPageRef(e.target.value)}
                      placeholder="例如：《结构估计导论》第 14 章或对应网址…"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent text-[14px] text-[#1D1D1F] placeholder-[#6E6E73] focus:bg-white focus:border-[#1F4E5F] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor={contentInputId}
                      className="block text-[12.5px] font-medium text-[#515154]"
                    >
                      具体说明 <span aria-hidden="true" className="text-[#1F4E5F]">*</span>
                    </label>
                    <textarea
                      ref={contentRef}
                      id={contentInputId}
                      name="content"
                      required
                      minLength={4}
                      maxLength={3000}
                      rows={4}
                      value={content}
                      aria-invalid={contentError ? 'true' : 'false'}
                      aria-describedby={contentError ? contentErrorId : undefined}
                      onBlur={() => setContentTouched(true)}
                      onChange={(e) => {
                        setContent(e.target.value);
                        if (submitError) setSubmitError('');
                      }}
                      onKeyDown={handleTextareaKeyDown}
                      placeholder="请简明描述发现的勘误、功能建议或交流事项（至少 4 个字，Ctrl+Enter 可发送）…"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] border text-[14px] text-[#1D1D1F] placeholder-[#6E6E73] leading-relaxed focus:bg-white focus:outline-none resize-y transition-colors ${
                        contentError
                          ? 'border-[#B42318] focus:border-[#B42318]'
                          : 'border-transparent focus:border-[#1F4E5F]'
                      }`}
                    />
                    {contentError && (
                      <p
                        id={contentErrorId}
                        role="alert"
                        className="flex items-center gap-1.5 text-[12.5px] text-[#B42318]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{contentError}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor={contactInputId}
                      className="block text-[12.5px] font-medium text-[#515154]"
                    >
                      回信方式（选填）
                    </label>
                    <input
                      id={contactInputId}
                      name="contact"
                      type="text"
                      maxLength={160}
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="邮箱或微信号，仅在需要回复时使用…"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent text-[14px] text-[#1D1D1F] placeholder-[#6E6E73] focus:bg-white focus:border-[#1F4E5F] focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Honeypot field hidden from human visitors & assistive tech */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] w-px h-px overflow-hidden"
                  >
                    <label htmlFor={honeypotId}>Website</label>
                    <input
                      id={honeypotId}
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {activeSiteKey && (
                    <div className="space-y-1.5">
                      <div ref={turnstileBoxRef} className="min-h-[2px]" />
                      <div className="flex items-center gap-1.5 text-[11.5px] text-[#6E6E73]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#515154] shrink-0" aria-hidden="true" />
                        <span>已启用自动防垃圾校验</span>
                      </div>
                    </div>
                  )}

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#FEF3F2] border border-[#FECDCA] px-3.5 py-2.5 text-[13px] text-[#B42318] flex items-start gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyFormatted}
                      className="press-scale inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/[0.14] text-[12.5px] font-medium text-[#515154] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors cursor-pointer"
                    >
                      {copiedFeedback ? (
                        <Check className="w-3.5 h-3.5 text-[#1F4E5F]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedFeedback ? '已复制文本' : '仅复制文本'}</span>
                    </button>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="press-scale inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#1D1D1F] text-white text-[13px] font-medium hover:bg-[#333336] disabled:opacity-55 transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{submitting ? '正在发送…' : '发送反馈'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
