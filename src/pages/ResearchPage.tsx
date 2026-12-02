import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ECOSYSTEM_PLATFORMS, RESEARCH_PRODUCTS } from '../data/senciumData';

export function ResearchPage() {
  const [healthEraIdx, setHealthEraIdx] = useState(0);
  const [empStageIdx, setEmpStageIdx] = useState(0);

  const healthEras = [
    {
      period: '1963–1999',
      title: '理论奠基与社会实验',
      detail: '从 Kenneth Arrow (1963) 阐明医疗市场的不确定性与非市场制度，到 Grossman 健康资本模型、医生诱导需求，以及 RAND 健康保险实验量化价格弹性与道德风险。',
    },
    {
      period: '2000–2011',
      title: '可信度革命与行政数据',
      detail: 'Oregon 健康保险抽签实验、Medicare 65 岁断点设计与大规模索赔数据库进入核心期刊，精准识别医保覆盖对健康产出与家庭财务风险的因果效应。',
    },
    {
      period: '2012–2022',
      title: '选择市场、医生行为与市场设计',
      detail: '研究转向供给侧激励、医师认知负荷、算法偏见及肾脏匹配市场设计，结构 IO 模型与自然实验高度融合。',
    },
    {
      period: '2023–2026+',
      title: '中国医改、AI 医疗责任与 GLP-1',
      detail: '系统梳理三明医改、药品零加成、集采与 DRG/DIP 支付改革，并追踪人工智能诊疗责任、GLP-1 药物与老龄长期照护新议程。',
    },
  ];

  const empiricalStages = [
    {
      name: '测度 (Measurement)',
      focus: '代理变量与真实概念的距离',
      note: '剖析《Science》观鸟文章争议与大模型文本分类：当观测积极性或 AI 预测误差随政策系统变化时，非经典测量误差会直接扭曲后续回归。',
    },
    {
      name: '识别 (Identification)',
      focus: '目标估计量与洁净比较组',
      note: '《理解异质性 DID：现代观点》明确区分 Estimand 与 Estimator，严防“坏控制变量”及交错设计中以已处理组为对照的禁忌比较。',
    },
    {
      name: '估计 (Estimation)',
      focus: 'CS / SA / BJS / ETWFE 与结构估计',
      note: '对比静态 TWFE 负权重问题与现代组别-时期估计量，结合连续处理与神经网络摊销推断为动态结构模型求解提速。',
    },
    {
      name: '推断 (Inference)',
      focus: '标准误纠偏与假说分离',
      note: '总结 Dell & Rambachan (2026) NBER 讲座：使用非结构化预测值进入回归必须引入纠偏统计推断，且严格分离假说生成与检验样本。',
    },
  ];

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* Header + Sticky Section Anchor Bar */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-16 pb-12 border-b border-[#141413]/10">
        <div className="max-w-3xl space-y-4">
          <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
            ECONOMIC RESEARCH &amp; MONOGRAPHS
          </div>
          <h1 className="font-editorial text-[28px] sm:text-[36px] [text-wrap:balance] font-bold leading-[1.16] tracking-[-0.02em]">
            经济学研究
          </h1>
          <p className="text-[16px] leading-[1.78] text-[#575652]">
            围绕理解现代经济学、健康经济学、实证研究方法、申椿学堂（教材与讲义）以及 NBER / Top5 最新论文追踪五个板块展开研究与整理。
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5 text-[13px]">
          {[
            { href: '#ume', label: '理解现代经济学' },
            { href: '#healthecon', label: '健康经济学' },
            { href: '#empirical', label: '实证研究方法' },
            { href: '#senecon', label: '申椿学堂' },
            { href: '#frontiers', label: 'NBER & Top5 最新论文' },
          ].map((a) => (
            <a
              key={a.href}
              href={a.href}
              className="px-4 py-1.5 rounded-full bg-[#F0EFEA] hover:bg-[#141413] hover:text-[#FAF9F5] transition-colors font-medium"
            >
              {a.label}
            </a>
          ))}
        </div>
      </section>

      {/* 1. 理解现代经济学 */}
      <section id="ume" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20 border-b border-[#141413]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono-tab text-[12px] tracking-[0.14em] uppercase text-[#C96442]">
              UNDERSTANDING MODERN ECONOMICS
            </span>
            <h2 className="font-editorial text-[32px] font-bold">理解现代经济学</h2>
            <p className="text-[15px] leading-[1.8] text-[#575652]">
              {RESEARCH_PRODUCTS[3].summary}
            </p>
            <a
              href="https://ume.sencium.org/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#141413] text-[#FAF9F5] text-[13px] font-medium hover:opacity-88 transition-opacity"
            >
              打开理解现代经济学 (ume.sencium.org) <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
            {[
              { yr: '1937 / 1991', who: '罗纳德·科斯', work: '《企业的性质》与《生产的制度结构》', note: '从交易成本视角重构企业边界与现代组织经济学原点。' },
              { yr: '1938', who: '保罗·萨缪尔森', work: '《不依赖效用概念的消费理论》', note: '译注显示偏好奠基短文，连接 GARP 与 Afriat 定理。' },
              { yr: '1936', who: 'J. M. 凯恩斯', work: '《就业、利息和货币通论》导读', note: '重返有效需求与不确定性文本，对照新凯恩斯演进。' },
            ].map((item) => (
              <div key={item.who} className="rounded-2xl bg-[#F0EFEA] p-6 space-y-2.5 border border-[#141413]/8">
                <div className="font-mono-tab text-[12px] text-[#C96442]">{item.yr}</div>
                <div className="text-[13px] text-[#7A7872]">{item.who}</div>
                <h3 className="font-editorial text-[17px] font-bold leading-snug">{item.work}</h3>
                <p className="text-[13px] leading-[1.7] text-[#575652]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. 健康经济学 */}
      <section id="healthecon" className="bg-[#F0EFEA] py-20 border-b border-[#141413]/10">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono-tab text-[12px] tracking-[0.14em] uppercase text-[#C96442]">
                HEALTH ECONOMICS · HEALTHECON-TEXTBOOK
              </span>
              <h2 className="font-editorial text-[32px] sm:text-[38px] font-bold">
                健康经济学与《如此健康三十年》
              </h2>
              <p className="text-[15px] leading-[1.8] text-[#575652]">
                以 46,297 字长文《如此健康三十年：健康经济学的发展》为总纲，持续构建开放教材、中国医改专题与 NBER / ASSA 健康经济学论文索引。
              </p>
            </div>
            <div className="flex flex-wrap gap-3 self-start shrink-0">
              <a
                href="https://bing.sencium.org/article/2026-11-29-health-economics-thirty-years"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#141413] text-[#FAF9F5] text-[13px] font-medium hover:opacity-88 transition-opacity"
              >
                阅读《如此健康三十年》 <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://bing.sencium.org/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#141413]/20 bg-[#FAF9F5] text-[#141413] text-[13px] font-medium hover:border-[#141413] transition-colors"
              >
                健康经济学文稿专栏 <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://healthecon.sencium.org/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#141413]/20 bg-[#FAF9F5] text-[#141413] text-[13px] font-medium hover:border-[#141413] transition-colors"
              >
                healthecon 研究观察 <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {healthEras.map((era, idx) => (
              <button
                key={era.period}
                type="button"
                onClick={() => setHealthEraIdx(idx)}
                className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                  healthEraIdx === idx
                    ? 'bg-[#141413] text-[#FAF9F5] border-[#141413]'
                    : 'bg-[#FAF9F5] text-[#575652] border-[#141413]/10 hover:border-[#141413]/30'
                }`}
              >
                <div className="font-mono-tab text-[12px] opacity-75">{era.period}</div>
                <div className="font-editorial text-[15px] font-bold mt-1">{era.title}</div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-[#FAF9F5] border border-[#141413]/10 p-7 sm:p-9">
            <div className="font-mono-tab text-[12px] text-[#C96442] mb-2">
              {healthEras[healthEraIdx].period} · {healthEras[healthEraIdx].title}
            </div>
            <p className="text-[16px] leading-[1.82] text-[#141413]">
              {healthEras[healthEraIdx].detail}
            </p>
          </div>
        </div>
      </section>

      {/* 3. 实证研究方法 */}
      <section id="empirical" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20 border-b border-[#141413]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono-tab text-[12px] tracking-[0.14em] uppercase text-[#C96442]">
              EMPIRICAL METHODS &amp; WRITING
            </span>
            <h2 className="font-editorial text-[32px] font-bold">实证研究方法与写作</h2>
            <p className="text-[15px] leading-[1.8] text-[#575652]">
              涵盖计量方法、因果推断（2.8 万字异质性 DID）、AI 时代实证研究规范（4.2 万字 NBER Methods 综述）以及实证论文的写作与表达经验。
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href="https://methods.sencium.org/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#141413] text-[#FAF9F5] text-[13px] font-medium hover:opacity-88 transition-opacity"
              >
                打开实证研究方法 (methods.sencium.org) <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://methods.sencium.org/article/2026-08-24-measurement-identification-inference"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F0EFEA] text-[#141413] text-[13px] font-medium hover:bg-[#E5E2DA] transition-colors"
              >
                测度、识别、估计、推断 <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {empiricalStages.map((s, idx) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setEmpStageIdx(idx)}
                  className={`py-2.5 px-3 rounded-xl text-[13px] font-medium cursor-pointer border transition-colors ${
                    empStageIdx === idx
                      ? 'bg-[#141413] text-[#FAF9F5] border-[#141413]'
                      : 'bg-[#F0EFEA] text-[#575652] border-transparent hover:border-[#141413]/20'
                  }`}
                >
                  {s.name.split(' ')[2]}
                </button>
              ))}
            </div>
            <div className="rounded-2xl bg-[#F0EFEA] p-7 border border-[#141413]/10 space-y-2.5">
              <div className="font-mono-tab text-[12px] text-[#C96442]">
                {empiricalStages[empStageIdx].name}
              </div>
              <h3 className="font-editorial text-[22px] font-bold">
                {empiricalStages[empStageIdx].focus}
              </h3>
              <p className="text-[15px] leading-[1.8] text-[#575652]">
                {empiricalStages[empStageIdx].note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 申椿学堂 (SenEcon) & 5. NBER / Top5 最新论文 */}
      <section className="bg-[#0B0F14] text-[#EDECE7] py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 space-y-20">
          {/* 4. 申椿学堂 */}
          <div id="senecon" className="space-y-12 pb-16 border-b border-white/10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <span className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#C96442]">
                  SENECON · 教材、讲义与配套代码
                </span>
                <h2 className="font-editorial text-[34px] font-bold">申椿学堂</h2>
                <p className="text-[16px] leading-[1.8] text-[#B8B4AA]">
                  包含《结构估计导论》《最优运输理论》《健康经济学教材》以及各类专题讲义、Slides 与可复现代码网页。
                </p>
              </div>
              <a
                href="https://senecon.sencium.org/"
                target="_blank"
                rel="noreferrer"
                className="self-start lg:self-end inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#EDECE7] text-[#0B0F14] text-[13px] font-medium hover:bg-white transition-colors shrink-0"
              >
                进入申椿学堂 (senecon.sencium.org) <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="rounded-2xl bg-[#121821] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center">
                <div className="w-36 shrink-0 rounded-xl overflow-hidden shadow-xl border border-white/10 bg-[#0B0F14]">
                  <img
                    src="/assets/structural-cover.webp"
                    alt="《结构估计导论》封面"
                    className="w-full h-auto block"
                  />
                </div>
                <div className="space-y-3">
                  <div className="font-mono-tab text-[11px] uppercase tracking-[0.14em] text-[#C96442]">
                    上下两册 · 27 章 · Python &amp; Julia
                  </div>
                  <h3 className="font-editorial text-[24px] font-bold">结构估计导论</h3>
                  <p className="text-[14px] leading-[1.75] text-[#9E9B93]">
                    {RESEARCH_PRODUCTS[1].summary}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#121821] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center">
                <div className="w-44 shrink-0 rounded-xl overflow-hidden shadow-xl border border-white/10 bg-[#08131E]">
                  <img
                    src="/assets/transport-set.webp"
                    alt="《最优运输理论》三卷本"
                    className="w-full h-auto block"
                  />
                </div>
                <div className="space-y-3">
                  <div className="font-mono-tab text-[11px] uppercase tracking-[0.14em] text-[#C96442]">
                    三卷本 · 25 章 · 开放教材
                  </div>
                  <h3 className="font-editorial text-[24px] font-bold">最优运输理论</h3>
                  <p className="text-[14px] leading-[1.75] text-[#9E9B93]">
                    {RESEARCH_PRODUCTS[0].summary}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 5. NBER & Top5 最新论文 */}
          <div id="frontiers" className="space-y-8 pb-16 border-b border-white/10">
            <div className="max-w-2xl space-y-2">
              <span className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#C96442]">
                WORKING PAPERS &amp; TOP 5
              </span>
              <h2 className="font-editorial text-[32px] font-bold">NBER 与 Top5 最新论文</h2>
              <p className="text-[15px] leading-[1.75] text-[#B8B4AA]">
                自动化追踪国际经济学前沿工作论文与五大刊最新发表，保留中英文标题、摘要与原文 DOI 核对入口。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a
                href="https://nber.sencium.org/"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl bg-[#121821] border border-white/10 p-7 space-y-3 hover:border-[#C96442] transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tab text-[12px] text-[#C96442]">NBER WEEKLY</span>
                  <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#EDECE7]" />
                </div>
                <h3 className="font-editorial text-[22px] font-bold">NBER 最新论文</h3>
                <p className="text-[14px] leading-[1.75] text-[#9E9B93]">
                  每周按领域整理最新 NBER Working Papers，提供中文标题、摘要导读与 NBER 原文直达链接。
                </p>
              </a>

              <a
                href="https://top5papers.sencium.org/"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl bg-[#121821] border border-white/10 p-7 space-y-3 hover:border-[#C96442] transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tab text-[12px] text-[#C96442]">TOP 5 JOURNALS</span>
                  <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#EDECE7]" />
                </div>
                <h3 className="font-editorial text-[22px] font-bold">Top5 最新论文</h3>
                <p className="text-[14px] leading-[1.75] text-[#9E9B93]">
                  持续跟踪 AER、JPE、QJE、REStud 与 Econometrica 最新编入卷期及即将发表论文。
                </p>
              </a>
            </div>
          </div>

          {/* Ecosystem Tools Grid */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#9E9B93]">
                SENECON &amp; SUBDOMAINS · 申椿学堂与研究子域
              </div>
              <a
                href="https://senecon.sencium.org/"
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-[#EDECE7] hover:text-[#C96442] inline-flex items-center gap-1 transition-colors"
              >
                前往申椿学堂统一门户 (senecon.sencium.org) <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ECOSYSTEM_PLATFORMS.map((plat) => (
                <a
                  key={plat.name}
                  href={plat.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl bg-[#121821] border border-white/10 p-6 space-y-2.5 hover:border-[#C96442] transition-colors group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tab text-[12px] text-[#C96442]">{plat.en}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#EDECE7]" />
                  </div>
                  <h3 className="font-editorial text-[19px] font-bold">{plat.name}</h3>
                  <p className="text-[13px] leading-[1.68] text-[#9E9B93]">{plat.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
