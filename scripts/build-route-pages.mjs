import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const read = (path) => readFile(path, 'utf8');
const pages = JSON.parse(await read('src/data/routeMeta.json'));
const articles = JSON.parse(await read('public/archive/index.json'));
const template = await read('dist/index.html');
const escape = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
const urls = [];

const primaryNav = [
  ['/life', '申椿生活季刊 · Sencium Life Quarterly'],
  ['/econ', '经济学研究 · Sencium Economics'],
  ['/projects', '项目 · Sencium Projects'],
  ['/blogs', '随笔 · Blogs'],
  ['/about', '关于 · About Sencium'],
  ['https://life.sencium.org/', '申椿生活季刊 · life.sencium.org'],
  ['https://ocw.sencium.org/', '申椿学堂 · Sencium OpenCourseWare'],
  ['https://med.sencium.org/', '申椿诊疗手册 · Sencium Medical Manual'],
];

async function render(path, canonical, [label, summary], article = null) {
  const title = article ? `${label} · 申椿` : label;
  const url = 'https://sencium.org' + canonical;
  let content = `<p>${escape(summary)}</p>`;
  if (article) {
    const { content: body } = JSON.parse(await read(`public/archive/articles/${article.slug}.json`));
    const rendered = renderToStaticMarkup(createElement(Markdown, {
      remarkPlugins: [remarkGfm, remarkMath],
      rehypePlugins: [rehypeKatex],
      components: { h1: 'h2', img: ({ alt }) => alt || null },
    }, body));
    content = `<article><time>${escape(article.date)}</time>${rendered}</article>`;
  } else if (canonical === '/blogs') {
    content += '<ul>' + articles.map(a =>
      `<li><a href="/blogs/${encodeURIComponent(a.slug)}">${escape(a.title)}</a></li>`
    ).join('') + '</ul>';
  }
  const fallback = `<main class="${article ? 'max-w-3xl mx-auto p-6' : 'sr-only'}"><h1>${escape(label)}</h1>${content}<nav>${primaryNav
    .map(([href, text]) => `<a href="${escape(href)}">${escape(text)}</a>`)
    .join('')}</nav></main>`;
  const html = template
    .replace(/<title>.*?<\/title>/s, () => '<title>' + escape(title) + '</title>')
    .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + escape(summary))
    .replace(/(<meta property="og:(title|description|url|type)" content=")[^"]*/g, (_, start, key) =>
      start + escape({ title, description: summary, url, type: article ? 'article' : 'website' }[key]))
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, start) => start + escape(url))
    .replace('<div id="root"></div>', () => `<div id="root">${fallback}</div>`);

  if (path === '/') {
    // Overlap player startup with the main bundle, only on the film homepage.
    const player = (await readdir('dist/assets')).find(name => /^hls\.light-.*\.js$/.test(name));
    const hints = [
      player && `<link rel="modulepreload" crossorigin href="/assets/${player}">`,
      '<link rel="preload" as="image" media="(width <= 812px)" href="/brand/jin/compact.webp">',
      '<link rel="preload" as="image" media="(width > 812px)" href="/brand/jin/wide.webp">',
    ].filter(Boolean).join('\n    ');
    const home = html
      .replace('</head>', hints + '\n  </head>')
      .replace(/<link\s+href="https:\/\/fonts\.googleapis\.com\/css2[^"]+"\s+rel="stylesheet"/,
        tag => tag + ` media="print" onload="this.media='all';this.onload=null"`);
    await writeFile('dist/index.html', home);
  } else {
    const fileHtml = join('dist', path.slice(1) + '.html');
    await mkdir(dirname(fileHtml), { recursive: true });
    await writeFile(fileHtml, html);

    const fileIndex = join('dist', path.slice(1), 'index.html');
    await mkdir(dirname(fileIndex), { recursive: true });
    await writeFile(fileIndex, html);
  }
  if (path === canonical) urls.push(url);
}

const canonicalRoutes = ['/', '/life', '/econ', '/projects', '/blogs', '/about', '/progress', '/frontier'];
for (const path of canonicalRoutes) {
  if (pages[path]) await render(path, path, pages[path]);
}
await render('/research', '/econ', pages['/econ']);

for (const article of articles) {
  if (!/^[\p{L}\p{N}_-]+$/u.test(article.slug)) throw Error('Invalid article slug: ' + article.slug);
  const canonical = '/blogs/' + article.slug;
  const meta = [article.title, article.summary];
  await render(canonical, canonical, meta, article);
}

await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((url) => '  <url><loc>' + escape(encodeURI(url)) + '</loc></url>').join('\n') +
    '\n</urlset>\n',
);

const safeCdata = (html) => String(html).replace(/\]\]>/g, ']]]]><![CDATA[>');

const rssItems = articles
  .slice(0, 25)
  .map((a) => {
    const link = 'https://sencium.org/blogs/' + encodeURIComponent(a.slug);
    const pubDate = a.date ? new Date(a.date + 'T00:00:00Z').toUTCString() : new Date().toUTCString();
    const category = a.category || '随笔';
    const summary = a.summary || '';
    const plainDesc = [category, a.date, summary].filter(Boolean).join(' · ');
    const htmlBody = [
      `<p><strong>${escape(category)}</strong>${a.date ? `｜${escape(a.date)}` : ''}｜文 / 申椿</p>`,
      summary ? `<p>${escape(summary)}</p>` : '',
      `<p><a href="${escape(link)}">阅读原文 →</a></p>`,
    ].join('');
    return [
      '    <item>',
      '      <title>' + escape(a.title) + '</title>',
      '      <link>' + escape(link) + '</link>',
      '      <guid isPermaLink="true">' + escape(link) + '</guid>',
      '      <pubDate>' + escape(pubDate) + '</pubDate>',
      '      <category>' + escape(category) + '</category>',
      '      <description>' + escape(plainDesc) + '</description>',
      '      <content:encoded><![CDATA[' + safeCdata(htmlBody) + ']]></content:encoded>',
      '    </item>',
    ].join('\n');
  })
  .join('\n');

const rssXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
  '  <channel>',
  '    <title>申椿 Sencium · 随笔</title>',
  '    <link>https://sencium.org/blogs</link>',
  '    <description>自由生长，认真求知，热爱生活。申椿研究长文、论文精读与阅读随笔归档。</description>',
  '    <language>zh-cn</language>',
  '    <atom:link href="https://sencium.org/rss.xml" rel="self" type="application/rss+xml" />',
  rssItems,
  '  </channel>',
  '</rss>',
  '',
].join('\n');

await writeFile('dist/rss.xml', rssXml);
await writeFile('public/rss.xml', rssXml);
