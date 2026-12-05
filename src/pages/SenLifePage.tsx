import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { LIFE_HALL_CARDS, SENLIFE_PRODUCTS } from '../data/senciumData';

export function SenLifePage() {
  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* Roadshow Header */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 pt-16 pb-14 border-b border-[#141413]/10">
        <div className="max-w-3xl space-y-4">
          <h1 className="font-editorial text-[34px] sm:text-[46px] font-bold leading-[1.15] tracking-[-0.02em]">
            岁年春秋
          </h1>
          <p className="font-display-en text-[20px] italic text-[#7A7872]">
            Sencium Life
          </p>
          <p className="text-[16.5px] leading-[1.82] text-[#575652]">
            「上古有大椿者，以八千岁为春，以八千岁为秋。」围绕临床诊疗参考、生命四季读本、传统数术与日常物理游艺。
          </p>
        </div>
      </section>

      {/* Roadshow Showcase 1: Medical Reference */}
      <section id="med" className="max-w-[1320px] mx-auto px-6 sm:px-10 py-20 border-b border-[#141413]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#141413]/10 aspect-[16/11] bg-[#141413]">
            <img
              src="/images/life-bing.jpg"
              alt="诊疗手册"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight">
              诊疗手册
            </h2>
            <p className="text-[16px] leading-[1.85] text-[#575652] max-w-2xl">
              {SENLIFE_PRODUCTS[0].desc}
            </p>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.urls.med}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141413] text-[#FAF9F5] text-[14px] font-medium hover:opacity-88 transition-opacity"
              >
                打开诊疗手册 <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Roadshow Showcase 2: Four Seasons Life Reader */}
      <section id="seasons" className="max-w-[1320px] mx-auto px-6 sm:px-10 py-20 border-b border-[#141413]/10">
        <div className="mb-10 space-y-2 max-w-2xl">
          <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight">
            四季读本
          </h2>
          <p className="text-[15.5px] leading-[1.8] text-[#575652]">
            {SENLIFE_PRODUCTS[1].desc}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LIFE_HALL_CARDS.map((card) => (
            <a
              key={card.key}
              href={card.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl overflow-hidden bg-[#F0EFEA] border border-[#141413]/10 hover:border-[#C96442] flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="aspect-[16/11] overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <div className="text-[12.5px] font-medium text-[#C96442]">{card.name}</div>
                  <h3 className="font-editorial text-[18.5px] font-bold leading-snug group-hover:text-[#C96442] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.72] text-[#575652]">{card.subtitle}</p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-2 flex items-center justify-between text-[13px] font-medium">
                <span>进入展卷</span>
                <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#141413]" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Roadshow Showcase 3: Divination & Physics Play */}
      <section id="tools" className="max-w-[1320px] mx-auto px-6 sm:px-10 py-20">
        <div className="mb-10 space-y-2 max-w-2xl">
          <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight">
            数术与游艺
          </h2>
          <p className="text-[15.5px] leading-[1.8] text-[#575652]">
            常用六爻与小六壬起课工具，以及台球桌面刚体碰撞与走位物理实验室。
          </p>
        </div>

        <div id="cuelab" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SENLIFE_PRODUCTS.slice(2).map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-3xl bg-[#F0EFEA] border border-[#141413]/10 hover:border-[#C96442] p-8 space-y-3 flex flex-col justify-between transition-colors no-underline"
            >
              <div className="space-y-2">
                <h3 className="font-editorial text-[22px] font-bold text-[#141413] group-hover:text-[#C96442] transition-colors">
                  {item.name}
                </h3>
                {item.nameEn && (
                  <div className="font-display-en text-[15px] italic text-[#7A7872]">
                    {item.nameEn}
                  </div>
                )}
                <p className="text-[14.5px] leading-[1.8] text-[#575652]">
                  {item.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#141413] group-hover:text-[#C96442] pt-2">
                <span>{item.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

export default SenLifePage;
