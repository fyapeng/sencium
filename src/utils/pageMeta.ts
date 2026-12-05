import pages from '../data/routeMeta.json';

export function setPageMeta(path: string, article?: { title: string; summary: string }) {
  const canonical = path
    .replace(/^\/(notes|blog)(?=\/|$)/, '/blogs')
    .replace(/^\/research(?=\/|$)/, '/econ')
    .replace(/\/$/, '') || '/';
  const meta =
    (pages as Record<string, string[]>)[canonical] ??
    (canonical.startsWith('/blogs/') ? pages['/blogs'] : pages['/']);
  const title = article
    ? article.title + ' · 申椿 Sencium'
    : meta[0] + (meta === pages['/'] ? '' : ' · 申椿 Sencium');
  const description = article?.summary ?? meta[1];
  const url = 'https://sencium.org' + canonical;
  document.title = title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
  document.querySelector('meta[property="og:type"]')?.setAttribute('content', article ? 'article' : 'website');
  document.querySelector('meta[property="og:url"]')?.setAttribute('content', url);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
}
