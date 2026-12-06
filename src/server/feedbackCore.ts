export type FeedbackTopic = 'errata' | 'product' | 'academic';

export const FEEDBACK_TOPICS: Array<{ id: FeedbackTopic; label: string }> = [
  { id: 'errata', label: '教材与随笔勘误' },
  { id: 'product', label: '诊疗手册与工具建议' },
  { id: 'academic', label: '研究合作与交流' },
];

export const FEEDBACK_TOPIC_LABELS: Record<FeedbackTopic, string> = {
  errata: '教材与随笔勘误',
  product: '诊疗手册与工具建议',
  academic: '研究合作与交流',
};

export interface NormalizedFeedback {
  topic: FeedbackTopic;
  topicLabel: string;
  pageRef: string;
  content: string;
  contact: string;
  cfTurnstileResponse: string;
  createdAt: string;
}

export type FeedbackValidationResult =
  | { action: 'honeypot' }
  | { action: 'reject'; status: number; error: string }
  | { action: 'accept'; data: NormalizedFeedback };

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map<string, number[]>();

export function checkFeedbackRateLimit(ip: string, now = Date.now()): boolean {
  const key = (ip || 'unknown').trim() || 'unknown';
  const cutoff = now - RATE_WINDOW_MS;
  const recent = (rateBuckets.get(key) ?? []).filter((ts) => ts > cutoff);
  if (recent.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(key, recent);
    return false;
  }
  recent.push(now);
  rateBuckets.set(key, recent);
  if (rateBuckets.size > 500) {
    for (const [bucketKey, timestamps] of rateBuckets) {
      if (!timestamps.some((ts) => ts > cutoff)) {
        rateBuckets.delete(bucketKey);
      }
    }
  }
  return true;
}

export function isValidFeedbackTopic(value: unknown): value is FeedbackTopic {
  return value === 'errata' || value === 'product' || value === 'academic';
}

export function countHttpUrls(text: string): number {
  return (text.match(/https?:\/\/\S+/gi) ?? []).length;
}

export function looksLikeEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function validateFeedbackPayload(
  raw: Record<string, unknown>,
  clientIp: string,
  now = Date.now(),
): FeedbackValidationResult {
  const website = typeof raw.website === 'string' ? raw.website.trim() : '';
  if (website.length > 0) {
    return { action: 'honeypot' };
  }

  const elapsedMs = typeof raw.elapsedMs === 'number' ? raw.elapsedMs : Number(raw.elapsedMs ?? 0);
  if (!Number.isFinite(elapsedMs) || elapsedMs < 1200) {
    return { action: 'reject', status: 400, error: '提交过快，请确认填写完整后再发送。' };
  }

  if (!checkFeedbackRateLimit(clientIp, now)) {
    return { action: 'reject', status: 429, error: '提交过于频繁，请约 10 分钟后再试。' };
  }

  const topic: FeedbackTopic = isValidFeedbackTopic(raw.topic) ? raw.topic : 'errata';
  const pageRef = (typeof raw.pageRef === 'string' ? raw.pageRef : '/').trim().slice(0, 240) || '/';
  const content = (typeof raw.content === 'string' ? raw.content : '').trim();
  const contact = (typeof raw.contact === 'string' ? raw.contact : '').trim().slice(0, 160);
  const cfTurnstileResponse = (
    typeof raw.cfTurnstileResponse === 'string'
      ? raw.cfTurnstileResponse
      : typeof raw['cf-turnstile-response'] === 'string'
      ? raw['cf-turnstile-response']
      : ''
  ).trim();

  if (content.length < 4) {
    return { action: 'reject', status: 400, error: '反馈内容至少需要 4 个字符。' };
  }
  if (content.length > 3000) {
    return { action: 'reject', status: 400, error: '单条反馈请控制在 3000 字以内。' };
  }
  if (countHttpUrls(content) > 4) {
    return { action: 'reject', status: 400, error: '为防范垃圾信息，单条反馈请勿附带过多外部链接。' };
  }

  return {
    action: 'accept',
    data: {
      topic,
      topicLabel: FEEDBACK_TOPIC_LABELS[topic],
      pageRef,
      content,
      contact,
      cfTurnstileResponse,
      createdAt: new Date(now).toISOString(),
    },
  };
}

export function escapeHtmlText(text: string): string {
  return text.replace(/[&<>"']/g, (ch) => {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return map[ch] || ch;
  });
}
