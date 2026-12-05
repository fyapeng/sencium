import fs from 'node:fs';
import path from 'node:path';

const archiveDir = path.resolve('public/archive');
const articlesDir = path.join(archiveDir, 'articles');
const indexFile = path.join(archiveDir, 'index.json');

function restoreCodeParagraph(line) {
  const trimmed = line.trim();
  if (trimmed.length < 140) return line;
  if (!/^`{1,2}[^`]/.test(trimmed) || !/[^`]`{1,2}$/.test(trimmed)) return line;

  let inner = trimmed.replace(/^`{1,2}/, '').replace(/`{1,2}$/, '').trim();

  // Case 1: Bibliography list wrapped in single backticks (2024-08-09)
  if (inner.startsWith('- ')) {
    return inner.replace(/\s{3,}-\s+/g, '\n- ');
  }

  // Determine language hint
  let lang = 'text';
  if (/^(clear\b|scalar\b|gen\b|eststo:|xtset\b|\. \/\/|\. est)/i.test(inner)) lang = 'stata';
  else if (/^library\(|<-/.test(inner)) lang = 'r';
  else if (/^"latex-workshop|^\s*\{/.test(inner)) lang = 'json';
  else if (/^\$\s+python\b|^\[INFO\]/.test(inner)) lang = 'bash';

  let restored = inner;

  if (lang === 'json') {
    // Format JSON cleanly if parseable after wrapping, else split 3-space indents
    try {
      const wrapped = inner.trim().startsWith('{') ? inner : `{${inner}}`;
      const parsed = JSON.parse(wrapped);
      restored = JSON.stringify(parsed, null, 2);
    } catch {
      restored = inner.replace(/\s{6}/g, '\n  ').replace(/\s{3}/g, '\n');
    }
  } else if (lang === 'r' || lang === 'bash') {
    restored = inner.replace(/\s{6}/g, '\n\n').replace(/\s{3}/g, '\n');
  } else if (inner.includes('------') && (inner.includes('Coefficient') || inner.includes('(1)'))) {
    // Stata log / esttab ASCII table: preserve wide column spacing (>5 spaces between tokens on same row)
    // In WeChat turndown output, single newline became exactly 3 spaces before line-start patterns or after table borders
    restored = inner
      .replace(/(-{20,})\s{3,}/g, '$1\n')
      .replace(/\s{3,}(-{20,})/g, '\n$1')
      .replace(/\s{3,}(\.\s)/g, '\n$1')
      .replace(/\s{3,}(\((?:dropped|MWFE|Std\.\s*err|est\d))/g, '\n$1')
      .replace(/\s{3,}((?:HDFE|Absorbing|Statistics|Number of|R-squared|Adj R-squared|Adjusted R-squared|Within R-sq|Processing Time|Observations|Constant|Standard errors|\*\s*p<|r;\s*t=|Panel variable|Time variable|Halperin|Dependent variable|Independent variables|Iteration\s+\d+|Linear regression|Fixed-effects|Group variable|Absorbed |---\+|y\s*\||x1\s*\||x2\s*\||_cons\s*\||sigma_e\s*\||group1\s*\||group2\s*\||time\s*\||strid\s*\||\?\s*=|\*\s*=))/g, '\n$1')
      .replace(/\s{3}(x1\s{8,}|x2\s{8,})/g, '\n$1')
      .replace(/\s{3}(\([0-9.e-]+\)\s{3,}\()/g, '\n                  $1');
  } else {
    // Standard Stata code block
    restored = inner.replace(/\s{6}/g, '\n\n').replace(/\s{3}/g, '\n');
  }

  return '```' + lang + '\n' + restored.trim() + '\n```';
}

function unescapeOutsideMath(text) {
  // Split by $$...$$ and $...$ and ```...``` to avoid touching TeX or fenced code
  const parts = text.split(/(```[\s\S]*?```|\$\$[\s\S]*?\$\$|\$[^\n$]+?\$)/g);
  return parts
    .map((part, idx) => {
      if (idx % 2 === 1) {
        // Inside code or math: only fix HTML entities inside fenced code blocks
        if (part.startsWith('```')) {
          return part
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&')
            .replace(/\\([%.])/g, '$1');
        }
        return part;
      }
      return part
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/(\d)\\\./g, '$1.')
        .replace(/\\%/g, '%')
        .replace(/\\([_*])/g, '$1')
        .replace(/^-\s*•\s*/gm, '- ');
    })
    .join('');
}

function cleanContent(raw, slug) {
  let c = raw.replace(/\r\n/g, '\n').trim();

  // 1. Strip duplicate leading H1 + optional horizontal rule
  c = c.replace(/^#\s+[^\n]+\n+(?:\*\s*\*\s*\*\n+|\-{3,}\n+)?/, '');

  // 2. Fix legacy links
  c = c.replace(
    /\[([^\]]+)\]\(https?:\/\/methods\.sencium\.org\/article\/2024-02-07-julia-reghdfejl\)/g,
    '$1',
  );
  c = c.replace(
    /https?:\/\/(?:methods|bing|sheng|lao|si|ume)\.sencium\.org\/article\/([a-zA-Z0-9_-]+)/g,
    '/blogs/$1',
  );
  c = c.replace(/https?:\/\/fyapeng\.com\/healthecon/gi, 'https://healthecon.sencium.org');
  c = c.replace(/fyapeng\.com\/healthecon/gi, 'healthecon.sencium.org');
  c = c.replace(/（?https?:\/\/fyapeng\.com\/doctors）?/gi, '');
  c = c.replace(/fyapeng\.com\/doctors/gi, 'healthecon.sencium.org');

  // 3. Restore flattened inline code paragraphs
  c = c
    .split('\n')
    .map((line) => restoreCodeParagraph(line))
    .join('\n');

  // 4. Unescape leaked entities outside math
  c = unescapeOutsideMath(c);

  // Special polish for Health Economics 30 Years opening epigraph so poem renders as blockquote
  if (slug === '2026-11-29-health-economics-thirty-years' && c.startsWith('因为我们不知道死亡何时到达')) {
    const lines = c.split('\n');
    const blankIdx = lines.findIndex((l, i) => i > 0 && l.trim() === '' && lines[i + 1] && !lines[i + 1].startsWith('—'));
    if (blankIdx > 0 && blankIdx <= 8) {
      const epigraph = lines
        .slice(0, blankIdx)
        .filter((l) => l.trim())
        .map((l) => `> ${l.trim()}`)
        .join('\n');
      c = epigraph + '\n\n' + lines.slice(blankIdx + 1).join('\n');
    }
  }

  return c.trim() + '\n';
}

const CUSTOM_SUMMARIES = {
  '2026-11-29-health-economics-thirty-years':
    '以两版《健康经济学手册》及近十五年顶刊研究为坐标，沿“现实制度问题 × 实证识别演进”双线梳理不确定性、健康资本、医生决策、市场设计以及中国医改与医疗 AI 前沿。',
  '2025-01-02-statanow-hdfe-vs-reghdfejl':
    '在亿级样本下实测对比 StataNow 内置 areg/xtreg 新版高维固定效应吸收选项与 reghdfe、Julia 后端 reghdfejl 的运算速度、自由度处理及交互固定效应支持差异。',
  '2025-02-05-beyond-the-ivory-tower':
    '面向初入学术道路的青年研究者：走出纯文献缝隙的焦虑循环，保持对真实制度土壤与具体人间问题的锐气与定力。',
  '2023-08-21-film-notes-01':
    '围绕《八角笼中》《热烈》《孤注一掷》等院线电影的观影随记：当聚光灯下的奇迹叙事退去，普通人如何在现实结构中安顿自身。',
};

function buildCleanSummary(content, slug, fallbackTitle) {
  if (CUSTOM_SUMMARIES[slug]) return CUSTOM_SUMMARIES[slug];

  const paragraphs = content
    .replace(/```[\s\S]*?```/g, '')
    .replace(/\$\$[\s\S]*?\$\$/g, '')
    .split(/\n{2,}/)
    .map((p) =>
      p
        .replace(/^>+\s*/gm, '')
        .replace(/^#+\s+.*/gm, '')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[*_`~]/g, '')
        .replace(/\$[^$]+\$/g, '')
        .replace(/^-\s*•?\s*/gm, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter((p) => {
      if (p.length < 32) return false;
      if (/^(文献来源|原文信息|资料说明|编辑[︱|]|来源[︱|]|部分翻译|分享一篇|最近的几篇|标题：|作者：)/.test(p)) return false;
      if (/^(Vol\.\s*\d|https?:\/\/)/.test(p)) return false;
      if (p === fallbackTitle) return false;
      return true;
    });

  let candidate = paragraphs[0] || paragraphs[1] || fallbackTitle;
  // Trim cleanly at sentence boundary within 60..135 chars
  if (candidate.length > 128) {
    const slice = candidate.slice(0, 128);
    const lastStop = Math.max(slice.lastIndexOf('。'), slice.lastIndexOf('；'), slice.lastIndexOf('！'), slice.lastIndexOf('？'));
    if (lastStop >= 48) {
      candidate = slice.slice(0, lastStop + 1);
    } else {
      candidate = slice.replace(/[，、：,\s]+$/, '') + '……';
    }
  }
  return candidate;
}

function estimateReadingMinutes(content) {
  // Exclude verbose regression logs inside ```stata / ```text blocks from inflating reading time
  const proseOnly = content.replace(/```[\s\S]*?```/g, (block) => block.slice(0, 300));
  const cjk = (proseOnly.match(/[\u4e00-\u9fff]/g) || []).length;
  const words = (proseOnly.replace(/[\u4e00-\u9fff]/g, ' ').match(/[a-zA-Z0-9]+/g) || []).length;
  return Math.max(2, Math.round((cjk + words * 1.5) / 450));
}

const rawIndex = JSON.parse(fs.readFileSync(indexFile, 'utf8'));
// Remove exact duplicate 2024-02-07-julia-reghdfejl (whose body duplicated 2025-01-02)
const filteredIndex = rawIndex.filter((item) => item.slug !== '2024-02-07-julia-reghdfejl');
const dupFile = path.join(articlesDir, '2024-02-07-julia-reghdfejl.json');
if (fs.existsSync(dupFile)) fs.unlinkSync(dupFile);

for (const item of filteredIndex) {
  const artPath = path.join(articlesDir, `${item.slug}.json`);
  if (!fs.existsSync(artPath)) continue;
  const art = JSON.parse(fs.readFileSync(artPath, 'utf8'));

  // Clean title prefixes if any remain
  const cleanTitle = art.title
    .replace(/^(长文|NBER|RAND|QJE|AER|JPE|预告)[︱|｜]\s*/, '')
    .trim();

  const cleanedContent = cleanContent(art.content, item.slug);
  const cleanedSummary = buildCleanSummary(cleanedContent, item.slug, cleanTitle);
  const mins = estimateReadingMinutes(cleanedContent);

  item.title = cleanTitle;
  item.summary = cleanedSummary;
  item.readingMinutes = mins;

  art.title = cleanTitle;
  art.summary = cleanedSummary;
  art.readingMinutes = mins;
  art.content = cleanedContent;

  fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + '\n');
}

fs.writeFileSync(indexFile, JSON.stringify(filteredIndex, null, 2) + '\n');
console.log(`Cleaned ${filteredIndex.length} articles successfully.`);
