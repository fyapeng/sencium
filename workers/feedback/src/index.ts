import {
  countHttpUrls,
  escapeHtmlText,
  FEEDBACK_TOPIC_LABELS,
  isValidFeedbackTopic,
  looksLikeEmail,
  type FeedbackTopic,
  type NormalizedFeedback,
} from '../../../src/server/feedbackCore';

type WorkerEnv = Env & {
  TURNSTILE_SECRET_KEY?: string;
};

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function verifyTurnstile(
  secret: string,
  token: string,
  remoteip: string,
  allowedHostnamesRaw: string,
): Promise<boolean> {
  if (!token || token.length > 2048) return false;
  const allowedHostnames = new Set(
    allowedHostnamesRaw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  );
  if (allowedHostnames.size === 0) return false;

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(8000),
      body: new URLSearchParams({ secret, response: token, remoteip }),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as {
      success?: boolean;
      action?: string;
      hostname?: string;
    };
    return Boolean(
      data.success &&
        data.action === 'feedback' &&
        data.hostname &&
        allowedHostnames.has(data.hostname),
    );
  } catch {
    return false;
  }
}

function buildEmailText(item: NormalizedFeedback, referenceId: string): string {
  return [
    `[申椿 Sencium · ${item.topicLabel}] ${referenceId}`,
    `时间：${item.createdAt}`,
    `页面：${item.pageRef}`,
    `回信方式：${item.contact || '未留'}`,
    '',
    '反馈内容：',
    item.content,
  ].join('\n');
}

function buildEmailHtml(item: NormalizedFeedback, referenceId: string): string {
  return [
    '<div style="font-family:sans-serif;max-width:600px;line-height:1.7;color:#141413;">',
    `<h2 style="margin:0 0 12px;font-size:18px;">申椿反馈 · ${escapeHtmlText(item.topicLabel)}</h2>`,
    `<p style="margin:0 0 8px;color:#575652;font-size:13px;">编号：<code>${escapeHtmlText(referenceId)}</code> · 页面：<code>${escapeHtmlText(item.pageRef)}</code></p>`,
    `<p style="margin:0 0 16px;color:#575652;font-size:13px;">回信方式：${escapeHtmlText(item.contact || '未留')}</p>`,
    `<div style="padding:14px 16px;background:#f4f2ec;border-radius:8px;white-space:pre-wrap;">${escapeHtmlText(item.content)}</div>`,
    '</div>',
  ].join('');
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
    }

    let raw: Record<string, unknown>;
    try {
      raw = (await request.json()) as Record<string, unknown>;
    } catch {
      return jsonResponse({ ok: false, error: '请求格式无效。' }, 400);
    }

    const website = typeof raw.website === 'string' ? raw.website.trim() : '';
    if (website.length > 0) {
      return jsonResponse({ ok: true, referenceId: 'FB-ACCEPTED' }, 200);
    }

    const elapsedMs = typeof raw.elapsedMs === 'number' ? raw.elapsedMs : Number(raw.elapsedMs ?? 0);
    if (!Number.isFinite(elapsedMs) || elapsedMs < 1200) {
      return jsonResponse({ ok: false, error: '提交过快，请确认填写完整后再发送。' }, 400);
    }

    const topic: FeedbackTopic = isValidFeedbackTopic(raw.topic) ? raw.topic : 'errata';
    const pageRef =
      (typeof raw.pageRef === 'string' ? raw.pageRef : '/').trim().slice(0, 240) || '/';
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
      return jsonResponse({ ok: false, error: '反馈内容至少需要 4 个字符。' }, 400);
    }
    if (content.length > 3000) {
      return jsonResponse({ ok: false, error: '单条反馈请控制在 3000 字以内。' }, 400);
    }
    if (countHttpUrls(content) > 4) {
      return jsonResponse(
        { ok: false, error: '为防范垃圾信息，单条反馈请勿附带过多外部链接。' },
        400,
      );
    }

    const clientIp =
      request.headers.get('cf-connecting-ip') ||
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'unknown';

    if (env.TURNSTILE_SECRET_KEY) {
      const ok = await verifyTurnstile(
        env.TURNSTILE_SECRET_KEY,
        cfTurnstileResponse,
        clientIp,
        env.TURNSTILE_HOSTNAMES || '',
      );
      if (!ok) {
        console.log(JSON.stringify({ event: 'feedback_turnstile_rejected', pageRef }));
        return jsonResponse({ ok: false, error: '人机验证未通过，请刷新验证框后重试。' }, 403);
      }
    }

    const nowMs = Date.now();
    const createdAt = new Date(nowMs).toISOString();
    const ipHash = await sha256Hex(clientIp);

    const recentRow = await env.DB.prepare(
      'SELECT COUNT(*) AS cnt FROM feedback_submissions WHERE ip_hash = ? AND created_at_ms > ?',
    )
      .bind(ipHash, nowMs - RATE_WINDOW_MS)
      .first<{ cnt: number }>();

    if (Number(recentRow?.cnt ?? 0) >= RATE_LIMIT_MAX) {
      return jsonResponse({ ok: false, error: '提交过于频繁，请约 10 分钟后再试。' }, 429);
    }

    const referenceId = `FB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const item: NormalizedFeedback = {
      topic,
      topicLabel: FEEDBACK_TOPIC_LABELS[topic],
      pageRef,
      content,
      contact,
      cfTurnstileResponse,
      createdAt,
    };

    await env.DB.prepare(
      `INSERT INTO feedback_submissions
        (id, topic, topic_label, page_ref, content, contact, ip_hash, created_at_ms, created_at_iso, email_sent, email_note)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, '')`,
    )
      .bind(
        referenceId,
        item.topic,
        item.topicLabel,
        item.pageRef,
        item.content,
        item.contact,
        ipHash,
        nowMs,
        createdAt,
      )
      .run();

    let emailSent = 0;
    let emailNote = '';
    if (env.EMAIL && env.FEEDBACK_TO_EMAIL) {
      const replyTo = looksLikeEmail(item.contact) ? item.contact.trim() : undefined;
      const sendTo = async (recipient: string) => {
        await env.EMAIL.send({
          from: { email: env.FEEDBACK_FROM_EMAIL, name: '申椿 Sencium' },
          to: recipient,
          ...(replyTo ? { replyTo } : {}),
          subject: `[申椿 · ${item.topicLabel}] ${item.pageRef}`,
          text: buildEmailText(item, referenceId),
          html: buildEmailHtml(item, referenceId),
        });
      };

      try {
        await sendTo(env.FEEDBACK_TO_EMAIL);
        emailSent = 1;
        emailNote = 'sent:primary';
      } catch (primaryErr) {
        const primaryMsg = primaryErr instanceof Error ? primaryErr.message : String(primaryErr);
        console.error(
          JSON.stringify({ event: 'feedback_email_primary_failed', referenceId, error: primaryMsg }),
        );
        if (env.FEEDBACK_FALLBACK_EMAIL && env.FEEDBACK_FALLBACK_EMAIL !== env.FEEDBACK_TO_EMAIL) {
          try {
            await sendTo(env.FEEDBACK_FALLBACK_EMAIL);
            emailSent = 1;
            emailNote = 'sent:fallback';
          } catch (fallbackErr) {
            const fallbackMsg =
              fallbackErr instanceof Error ? fallbackErr.message : String(fallbackErr);
            emailNote = `${primaryMsg} | fallback: ${fallbackMsg}`.slice(0, 240);
          }
        } else {
          emailNote = primaryMsg.slice(0, 240);
        }
      }

      await env.DB.prepare(
        'UPDATE feedback_submissions SET email_sent = ?, email_note = ? WHERE id = ?',
      )
        .bind(emailSent, emailNote, referenceId)
        .run();
    }

    console.log(
      JSON.stringify({
        event: 'feedback_accepted',
        referenceId,
        topic: item.topic,
        emailSent: Boolean(emailSent),
      }),
    );

    return jsonResponse({ ok: true, referenceId, emailSent: Boolean(emailSent) }, 200);
  },
} satisfies ExportedHandler<WorkerEnv>;
