import { ArrowUpRight, BookOpen, Compass, FlaskConical, LineChart, Newspaper, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const PRODUCTS = [
  {
    id: 'senecon',
    tag: 'TEXTBOOKS & LECTURES',
    title: '申椿学堂 SenEcon',
    subtitle: '开源经济学教材与课程讲义矩阵',
    desc: '围绕研究生与高年级本科生训练构建的开放教材体系，涵盖《结构估计导论》《最优运输理论》《健康经济学教材》及配套求解程序。',
    highlights: ['《最优运输理论》三卷本在线出版', '《结构估计导论》模型、识别与代码', '《健康经济学教材》制度与实证并重'],
    url: 'https://senecon.sencium.org/',
    cta: '进入申椿学堂',
    icon: BookOpen,
    featured: true,
    accent: '#C96442',
  },
  {
    id: 'healthecon',
    tag: 'BIBLIOMETRICS & OBSERVATORY',
    title: '健康经济学观察 HealthEcon',
    subtitle: '五大刊与 NBER 健康经济学文献计量平台',
    desc: '系统收录 AER、JPE、QJE、REStud、Econometrica 与 NBER 健康经济学论文元数据的开放观察站，支持历年发表份额、实证方法构成与研究主题交互检索。',
    highlights: ['Top 5 与 NBER 历年发表份额交互趋势', '健康经济学实证与结构方法演变图谱', '医疗保险、医生行为与 AI 医疗主题检索'],
    url: 'https://healthecon.sencium.org/',
    cta: '访问健康经济学观察站',
    icon: LineChart,
    featured: true,
    accent: '#2B5962',
  },
  {
    id: 'methods',
    tag: 'EMPIRICAL TOOLBOX',
    title: '实证研究方法 Methods',
    subtitle: '计量方法趋势、研究写作与程序工具箱',
    desc: '面向经济学实证研究者的工具箱：追踪主流计量方法在顶刊与工作论文中的使用趋势，并系统整理计量指南、学术写作规范与 Stata / R / Python / Julia 代码库。',
    highlights: ['NBER / Top 5 常用实证方法趋势折线图', '测度、识别、异质性 DID 与推断指南', 'Stata / R / Python / Julia 实证计算工具'],
    url: 'https://methods.sencium.org/',
    cta: '打开实证工具箱',
    icon: FlaskConical,
    featured: false,
    accent: '#4E6B58',
  },
  {
    id: 'ume',
    tag: 'CLASSICS & THEORY',
    title: '理解现代经济学 UME',
    subtitle: '经济学思想史与原典导读',
    desc: '重返科斯《企业的性质》《生产的制度结构》、萨缪尔森 (1938) 显示偏好、凯恩斯《就业通论》、Solow 与 Arrow 原始文本，以现代理论框架重新注解。',
    highlights: ['科斯 · 交易成本与企业边界', '萨缪尔森 · 显示偏好与 GARP', '凯恩斯与 Arrow · 不确定性与均衡'],
    url: 'https://ume.sencium.org/',
    cta: '阅读原典导读',
    icon: Sparkles,
    featured: false,
    accent: '#9A6F3E',
  },
  {
    id: 'frontier',
    tag: 'JMP · NOBEL · CLARK · ASSA',
    title: '经济学前沿',
    subtitle: '名校 JMP、诺贝尔奖、克拉克奖与 ASSA 专题',
    desc: '独立追踪全球经济学年度核心议程与学术风向标，系统整理 Top-6 名校求职论文、诺贝尔经济学奖、克拉克奖得主谱系与 ASSA 年会论文导览。',
    highlights: ['2026–27 名校 JMP（MIT/Harvard/Chicago 等）', 'ASSA 2027 健康经济学核心论文导览', '诺贝尔经济学奖与克拉克奖得主脉络'],
    url: '/frontier',
    internal: true,
    cta: '进入经济学前沿',
    icon: Compass,
    featured: false,
    accent: '#141413',
  },
  {
    id: 'papers',
    tag: 'WEEKLY & JOURNAL RADAR',
    title: 'NBER & Top 5 论文追踪',
    subtitle: '每周工作论文与五大刊最新发表速览',
    desc: '面向日常文献追踪的两个独立雷达站点，分别提供每周新发 NBER 工作论文中文导读，以及 AER / JPE / QJE / REStud / Econometrica 最新刊期速览。',
    highlights: ['NBER Weekly：每周工作论文摘要与标签检索', 'Top 5 Papers：五大刊最新目录与核心识别策略', '独立部署，专注高效浏览与检索'],
    url: 'https://nber.sencium.org/',
    secondaryUrl: 'https://top5papers.sencium.org/',
    cta: '打开 NBER Weekly',
    secondaryCta: '打开 Top 5 Papers',
    icon: Newspaper,
    featured: false,
    accent: '#575652',
  },
];

export function ResearchPage() {
  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* Hero */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-16 pb-14 border-b border-[#141413]/10">
        <div className="max-w-3xl space-y-4">
          <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
            SENCIUM RESEARCH PRODUCTS
          </div>
          <h1 className="font-editorial text-[30px] sm:text-[42px] [text-wrap:balance] font-bold leading-[1.14] tracking-[-0.02em]">
            经济学研究基础设施
          </h1>
          <p className="text-[16px] leading-[1.78] text-[#575652]">
            申椿将经济学研究拆分为相互协同的独立数字产品：开放教材、文献计量观察站、实证研究工具箱、原典导读与前沿雷达，各自运行在独立子域名上。
          </p>
        </div>

        {/* Direct Subdomain Quick Links */}
        <div className="mt-8 flex flex-wrap gap-2.5 text-[13px]">
          {[
            { href: 'https://senecon.sencium.org/', label: '申椿学堂 ↗', ext: true },
            { href: 'https://healthecon.sencium.org/', label: '健康经济学观察 ↗', ext: true },
            { href: 'https://methods.sencium.org/', label: '实证研究方法 ↗', ext: true },
            { href: 'https://ume.sencium.org/', label: '理解现代经济学 ↗', ext: true },
            { href: '/frontier', label: '经济学前沿', ext: false },
            { href: 'https://senlab.sencium.org/', label: 'SenLab 文献库 ↗', ext: true },
            { href: 'https://nber.sencium.org/', label: 'NBER 最新论文 ↗', ext: true },
            { href: 'https://top5papers.sencium.org/', label: 'Top5 最新论文 ↗', ext: true },
          ].map((item) =>
            item.ext ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-1.5 rounded-full bg-[#F0EFEA] hover:bg-[#141413] hover:text-[#FAF9F5] transition-colors font-medium"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.href}
                to={item.href}
                className="px-4 py-1.5 rounded-full bg-[#141413] text-[#FAF9F5] hover:opacity-88 transition-opacity font-medium"
              >
                {item.label}
              </Link>
            ),
          )}
        </div>
      </section>

      {/* Product Showcase Grid */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 py-16 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PRODUCTS.map((p) => {
            const Icon = p.icon;
            return (
              <article
                key={p.id}
                id={p.id === 'methods' ? 'empirical' : p.id}
                className={`scroll-mt-24 rounded-3xl border p-8 sm:p-10 flex flex-col justify-between gap-8 transition-colors ${
                  p.featured
                    ? 'bg-[#141413] text-[#FAF9F5] border-[#141413]'
                    : 'bg-[#F0EFEA] text-[#141413] border-[#141413]/10 hover:border-[#141413]/25'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className="font-mono-tab text-[11px] tracking-[0.16em] uppercase"
                      style={{ color: p.featured ? '#E89578' : p.accent }}
                    >
                      {p.tag}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        p.featured ? 'bg-white/10 text-[#FAF9F5]' : 'bg-white text-[#141413]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-editorial text-[26px] sm:text-[28px] font-bold tracking-tight">
                      {p.title}
                    </h2>
                    <div className={`text-[14px] font-medium ${p.featured ? 'text-[#FAF9F5]/70' : 'text-[#7A7872]'}`}>
                      {p.subtitle}
                    </div>
                  </div>

                  <p className={`text-[15px] leading-[1.8] ${p.featured ? 'text-[#FAF9F5]/82' : 'text-[#575652]'}`}>
                    {p.desc}
                  </p>

                  <ul
                    className={`space-y-2 pt-4 border-t text-[13.5px] ${
                      p.featured ? 'border-white/12 text-[#FAF9F5]/80' : 'border-[#141413]/10 text-[#3F3E3B]'
                    }`}
                  >
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="text-[#C96442] font-bold">·</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {p.internal ? (
                    <Link
                      to={p.url}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#141413] text-[#FAF9F5] text-[13px] font-medium hover:opacity-88 transition-opacity"
                    >
                      {p.cta} <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-medium transition-opacity hover:opacity-88 ${
                        p.featured ? 'bg-[#FAF9F5] text-[#141413]' : 'bg-[#141413] text-[#FAF9F5]'
                      }`}
                    >
                      {p.cta} <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  {p.secondaryUrl && p.secondaryCta && (
                    <a
                      href={p.secondaryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#141413]/20 text-[#141413] text-[13px] font-medium hover:bg-[#141413]/5 transition-colors"
                    >
                      {p.secondaryCta} <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
