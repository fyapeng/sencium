// Run from any checkout: node sync-network-footer.mjs <channel> <site-root>.
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const [name, directory] = process.argv.slice(2);
const channels = {
  senecon: '申椿学堂', methods: '实证方法', ume: '理解现代经济学', healthecon: '健康经济学',
  senlab: 'SenLab 文献库', nber: 'NBER Weekly', top5papers: 'Top5 论文',
  'senecon-see': '结构估计导论', 'senecon-ote': '最优运输理论', 'wechat-editor': '排版工具',
};
if (!Object.hasOwn(channels, name) || !directory) throw Error('Supply a channel name and site root.');
const layouts = {
  senlab: ['src/layouts/Layout.astro'], nber: ['src/components/Layout.astro'], top5papers: ['src/layouts/Layout.astro'],
  'senecon-see': ['index.html', 'chapters/index.html', 'cases/index.html', 'preface/index.html', 'code/index.html'],
  'senecon-ote': ['index.html', 'preface/index.html', 'code/index.html'], healthecon: ['index.html', 'reader.html'],
};
const cssFiles = {
  senecon: 'src/index.css', methods: 'src/index.css', ume: 'styles.css', healthecon: 'style.css',
  senlab: 'src/styles/global.css', nber: 'src/styles/global.css', top5papers: 'src/styles/global.css',
  'senecon-see': 'src/styles.css', 'senecon-ote': 'src/styles.css',
};
const css = (await readFile(new URL('network-footer.css', import.meta.url), 'utf8')).trimEnd() + '\n/* end sencium-network */\n';
const links = Object.entries(channels).map(([key, label]) => {
  const here = key === name;
  return '        <a href="' + (here ? '/' : 'https://' + key + '.sencium.org/') + '"' +
    (here ? ' aria-current="location"' : '') + '>' + label + '</a>';
});
const nav = [
  '<!-- sencium-network:start -->', '<nav class="sencium-network" aria-label="申椿站群">',
  '  <div class="sn-inner">', '    <a class="sn-brand" href="https://sencium.org/">申椿主站</a>',
  '    <div class="sn-links">', ...links, '    </div>', '  </div>', '</nav>', '<!-- sencium-network:end -->',
].join('\n');

async function update(file, change) {
  const path = join(directory, file);
  const original = await readFile(path, 'utf8');
  const next = change(original.replace(/\r\n/g, '\n'));
  if (next !== original.replace(/\r\n/g, '\n')) await writeFile(path, next);
}
for (const layout of layouts[name] ?? ['index.html']) {
  await update(layout, (html) => {
    if (!html.includes('</body>')) throw Error('No body in ' + layout);
    if (name === 'wechat-editor') {
      html = html.replace(/\s*\/\* 申椿站群导航 \*\/[\s\S]*?\/\* end sencium-network \*\/\s*/, '\n');
      html = html.replace('</style>', css + '</style>');
    }
    return html.includes('<!-- sencium-network:start -->')
      ? html.replace(/<!-- sencium-network:start -->[\s\S]*?<!-- sencium-network:end -->/, nav)
      : html.replace('</body>', nav + '\n</body>');
  });
}
if (cssFiles[name]) {
  await update(cssFiles[name], (source) =>
    source.includes('/* 申椿站群导航 */')
      ? source.replace(/\/\* 申椿站群导航 \*\/[\s\S]*?\/\* end sencium-network \*\//, css.trimEnd())
      : source.trimEnd() + '\n\n' + css);
}
