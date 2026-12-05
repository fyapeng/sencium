import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { SENECON_PRODUCTS } from '../data/senciumData';

export function ResearchPage() {
  const ocw = SENECON_PRODUCTS[0];
  const others = SENECON_PRODUCTS.slice(1);

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* Roadshow Header */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 pt-16 pb-14 border-b border-[#141413]/10">
        <div className="max-w-3xl space-y-4">
          <h1 className="font-editorial text-[34px] sm:text-[46px] font-bold leading-[1.15] tracking-[-0.02em]">
            经济学研究
          </h1>
          <p className="font-display-en text-[20px] italic text-[#7A7872]">
            Sencium Economics
          </p>
          <p className="text-[16.5px] leading-[1.82] text-[#575652]">
            整理课程讲义、文献计量观察站、实证研究方法、经典原典导读与经济学前沿动态。
          </p>
        </div>
      </section>

      {/* Flagship Roadshow: 申椿学堂 */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16 border-b border-[#141413]/10">
        <div className="rounded-3xl bg-[#141413] text-[#FAF9F5] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight">
              {ocw.name}
            </h2>
            {ocw.nameEn && (
              <p className="font-display-en text-[18px] italic text-[#FAF9F5]/65">
                {ocw.nameEn}
              </p>
            )}
            <p className="text-[15.5px] leading-[1.85] text-[#FAF9F5]/80 max-w-2xl">
              {ocw.desc}
            </p>
            <div className="pt-2">
              <a
                href={ocw.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF9F5] text-[#141413] text-[14px] font-medium hover:bg-[#EAE6DC] transition-colors"
              >
                {ocw.ctaLabel} <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 items-center">
            <div className="rounded-xl overflow-hidden border border-white/12 bg-[#08131E] shadow-xl">
              <img
                src="/assets/structural-cover.webp"
                alt="结构估计导论"
                className="w-full h-auto block"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-white/12 bg-[#08131E] shadow-xl">
              <img
                src="/assets/transport-set.webp"
                alt="最优运输理论"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Roadshow Product Grid */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {others.map((item) => {
            const anchorId =
              item.href === SITE_CONFIG.urls.healthecon
                ? 'healthecon'
                : item.href === SITE_CONFIG.urls.methods
                ? 'empirical'
                : item.href === SITE_CONFIG.urls.ume
                ? 'ume'
                : undefined;

            return (
              <article
                key={item.name}
                id={anchorId}
                className="scroll-mt-24 rounded-3xl bg-[#F0EFEA] border border-[#141413]/10 p-8 sm:p-9 flex flex-col justify-between gap-6 hover:border-[#141413]/25 transition-colors"
              >
                <div className="space-y-3">
                  <h2 className="font-editorial text-[24px] font-bold tracking-tight">
                    {item.name}
                  </h2>
                  {item.nameEn && (
                    <div className="font-display-en text-[15px] italic text-[#7A7872]">
                      {item.nameEn}
                    </div>
                  )}
                  <p className="text-[15px] leading-[1.82] text-[#575652]">{item.desc}</p>
                </div>

                <div>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#141413] hover:text-[#C96442] transition-colors"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      to={item.href}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#141413] hover:text-[#C96442] transition-colors"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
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
export default ResearchPage;
