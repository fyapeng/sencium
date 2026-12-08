import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { PROJECT_PRODUCTS } from '../data/senciumData';
import { noWidow } from '../utils/typography';

export function ProjectsPage() {
  const medManual = PROJECT_PRODUCTS[0];
  const utilityProjects = PROJECT_PRODUCTS.slice(1);

  return (
    <div className="bg-white text-[#1D1D1F]">
      {/* Roadshow Header */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 pt-20 pb-16 sm:pt-24 sm:pb-20">
        <div className="max-w-3xl space-y-4">
          <div className="font-display-en text-[19px] italic text-[#1F4E5F]">
            Sencium Projects
          </div>
          <h1 className="font-editorial text-[36px] sm:text-[50px] font-bold leading-[1.12] tracking-[-0.025em] [text-wrap:balance]">
            项目
          </h1>
          <p className="text-[17px] leading-[1.85] text-[#515154]">
            {noWidow('把规则推演清楚，做成打开即用的趁手器物。涵盖临床诊疗手册、传统数术起课与台球物理模拟。')}
          </p>
        </div>
      </section>

      {/* Roadshow Showcase 1: Medical Manual */}
      <section id="med" className="bg-[#F5F5F7] py-20 sm:py-24 scroll-mt-16">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-[0_18px_44px_rgba(0,0,0,0.08)] aspect-[16/11] bg-[#1D1D1F]">
            <img
              src="/images/life-bing.jpg"
              alt="诊疗手册"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-editorial text-[28px] sm:text-[38px] font-bold tracking-[-0.02em]">
              {medManual.name}
            </h2>
            <p className="text-[16px] leading-[1.85] text-[#515154] max-w-2xl">
              {noWidow(medManual.desc)}
            </p>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.urls.med}
                target="_blank"
                rel="noreferrer"
                className="press-scale inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1D1D1F] text-white text-[14px] font-medium hover:bg-[#333336] transition-colors"
              >
                <span>打开诊疗手册</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Roadshow Showcase 2: Divination & Physics Tools */}
      <section id="tools" className="bg-white py-20 sm:py-24 scroll-mt-16">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="mb-12 space-y-2 max-w-2xl">
            <h2 className="font-editorial text-[28px] sm:text-[38px] font-bold tracking-[-0.02em]">
              数术与物理实验
            </h2>
            <p className="text-[16px] leading-[1.8] text-[#515154]">
              面向日常起课与台球走位模拟的轻量工具，直接打开即可交互使用。
            </p>
          </div>

          <div id="cuelab" className="grid grid-cols-1 md:grid-cols-3 gap-6 scroll-mt-20">
            {utilityProjects.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl bg-[#F5F5F7] hover:bg-[#EBEBF0] p-8 space-y-4 flex flex-col justify-between transition-colors duration-200 no-underline"
              >
                <div className="space-y-2.5">
                  <h3 className="font-editorial text-[22px] font-bold text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                    {item.name}
                  </h3>
                  {item.nameEn && (
                    <div className="font-display-en text-[15px] italic text-[#6E6E73]">
                      {item.nameEn}
                    </div>
                  )}
                  <p className="text-[14.5px] leading-[1.8] text-[#515154]">
                    {noWidow(item.desc)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1F4E5F] pt-2">
                  <span>{item.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProjectsPage;
