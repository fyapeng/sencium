import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const read = (path) => readFile(path, 'utf8');
const pages = JSON.parse(await read('src/data/routeMeta.json'));
const articles = JSON.parse(await read('public/archive/index.json'));
const template = await read('dist/index.html');
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
const urls = [];

async function render(path, canonical, [label, summary], article = false) {
  const title = canonical === '/' ? label : label + ' · 申椿 Sencium';
  const url = 'https://sencium.org' + canonical;
  const html = template.replace(/<title>.*?<\/title>/s, () => '<title>' + escape(title) + '</title>')
    .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + escape(summary))
    .replace(/(<meta property="og:(title|description|url|type)" content=")[^"]*/g, (_, start, key) =>
      start + escape({ title, description: summary, url, type: article ? 'article' : 'website' }[key]))
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, start) => start + escape(url));
  const file = join('dist', path === '/' ? 'index.html' : path.slice(1) + '.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  if (path === canonical) urls.push(url);
}

for (const [path, meta] of Object.entries(pages)) await render(path, path, meta);
await render('/blog', '/notes', pages['/notes']);
for (const article of articles) {
  if (!/^[\p{L}\p{N}_-]+$/u.test(article.slug)) throw Error('Invalid article slug: ' + article.slug);
  const path = '/notes/' + article.slug;
  const meta = [article.title, article.summary];
  await render(path, path, meta, true);
  await render('/blog/' + article.slug, path, meta, true);
}
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((url) => '  <url><loc>' + escape(encodeURI(url)) + '</loc></url>').join('\n') + '\n</urlset>\n');
