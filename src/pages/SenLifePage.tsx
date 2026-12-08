import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { LIFE_RECENT_ISSUES, LIFE_RUBRICS } from '../data/senciumData';
import { noWidow } from '../utils/typography';

export function SenLifePage() {
  return (
    <div className="bg-white text-[#1D1D1F]">
      {/* Roadshow Header */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 pt-20 pb-16 sm:pt-24 sm:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <div className="font-display-en text-[19px] italic text-[#1F4E5F]">
              Sencium Life Quarterly
            </div>
            <h1 className="font-editorial text-[36px] sm:text-[50px] font-bold leading-[1.12] tracking-[-0.025em] [text-wrap:balance]">
              申椿生活季刊
            </h1>
            <p className="text-[17px] leading-[1.85] text-[#515154]">
              {noWidow('在这里，好好生活。在即时资讯的喧嚣之外，以清醒的机制分析与温和的长文，记录科技、社会、经济与普通人的日常。')}
            </p>
          </div>

          <a
            href={SITE_CONFIG.urls.life}
            target="_blank"
            rel="noreferrer"
            className="press-scale inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1D1D1F] text-white text-[14px] font-medium hover:bg-[#333336] transition-colors shrink-0 w-fit"
          >
            <span>进入当期封面</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Band 1: Recent Issues Archive Preview (Scalable across years) */}
      <section id="issues" className="bg-[#F5F5F7] py-20 sm:py-24 scroll-mt-16">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-editorial text-[28px] sm:text-[38px] font-bold tracking-[-0.02em]">
                近期卷号
              </h2>
              <p className="text-[16px] leading-[1.8] text-[#515154]">
                每期围绕一个核心议题展开，梳理机制变化与普通人的日常处境。
              </p>
            </div>
            <a
              href={`${SITE_CONFIG.urls.life}issues`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[14px] font-medium text-[#1F4E5F] hover:text-[#163A47] transition-colors shrink-0"
            >
              <span>全部往期目录</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {LIFE_RECENT_ISSUES.map((issue) => (
              <a
                key={issue.id}
                href={issue.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between gap-4 no-underline"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#1D1D1F] shadow-[0_14px_34px_rgba(0,0,0,0.09)]">
                    <img
                      src={issue.image}
                      alt={`${issue.issueNumber} · ${issue.title}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(11,12,14,0.08) 0%, rgba(11,12,14,0.22) 50%, rgba(11,12,14,0.85) 100%)',
                      }}
                    />
                    <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                      <div className="font-mono-tab text-[11.5px] text-white/75">
                        {issue.issueNumber}
                      </div>
                      <div className="font-editorial text-[23px] font-bold leading-tight">
                        {issue.title}
                      </div>
                    </div>
                  </div>

                  <p className="text-[14px] leading-[1.75] text-[#515154]">
                    {noWidow(issue.subtitle)}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#1F4E5F]">
                  <span>翻阅本期</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: Editorial Rubrics */}
      <section id="rubrics" className="bg-white py-20 sm:py-24 scroll-mt-16">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="mb-12 space-y-2 max-w-2xl">
            <h2 className="font-editorial text-[28px] sm:text-[38px] font-bold tracking-[-0.02em]">
              栏目导览
            </h2>
            <p className="text-[16px] leading-[1.8] text-[#515154]">
              既有剖析运行机制的理性坐标，也有落回具体衣食住行的人情温度。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-2">
            {LIFE_RUBRICS.map((rubric) => (
              <a
                key={rubric.id}
                href={rubric.href}
                target="_blank"
                rel="noreferrer"
                className="group py-6 border-t border-black/[0.08] space-y-2.5 block no-underline"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-[22px] font-bold text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                    {rubric.name}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F] shrink-0 transition-colors" aria-hidden="true" />
                </div>
                <p className="text-[14.5px] leading-[1.8] text-[#515154]">
                  {noWidow(rubric.desc)}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default SenLifePage;
