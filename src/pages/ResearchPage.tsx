import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { SENECON_PRODUCTS } from '../data/senciumData';
import { noWidow } from '../utils/typography';

export function ResearchPage() {
  const ocw = SENECON_PRODUCTS[0];
  const others = SENECON_PRODUCTS.slice(1);

  return (
    <div className="bg-white text-[#1D1D1F]">
      {/* Roadshow Header */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 pt-20 pb-16 sm:pt-24 sm:pb-20">
        <div className="max-w-3xl space-y-4">
          <div className="font-display-en text-[19px] italic text-[#1F4E5F]">
            Sencium Economics
          </div>
          <h1 className="font-editorial text-[36px] sm:text-[50px] font-bold leading-[1.12] tracking-[-0.025em] [text-wrap:balance]">
            经济学研究
          </h1>
          <p className="text-[17px] leading-[1.85] text-[#515154]">
            {noWidow('回到原典与识别，为严肃研究留出清晰底稿。涵盖开放课程讲义、主流计量方法、经典原典导读与每周前沿文献。')}
          </p>
        </div>
      </section>

      {/* Flagship Roadshow: 申椿学堂 */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 pb-20">
        <div className="rounded-[24px] bg-[#0B0C0E] text-white p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-editorial text-[28px] sm:text-[38px] font-bold tracking-[-0.02em]">
              {ocw.name}
            </h2>
            {ocw.nameEn && (
              <p className="font-display-en text-[18px] italic text-white/60">
                {ocw.nameEn}
              </p>
            )}
            <p className="text-[16px] leading-[1.85] text-white/78 max-w-2xl">
              {noWidow(ocw.desc)}
            </p>
            <div className="pt-2">
              <a
                href={ocw.href}
                target="_blank"
                rel="noreferrer"
                className="press-scale inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#1D1D1F] text-[14px] font-medium hover:bg-[#F5F5F7] transition-colors"
              >
                <span>{ocw.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 items-center">
            <div className="rounded-xl overflow-hidden bg-[#08131E]">
              <img
                src="/assets/structural-cover.webp"
                alt="结构估计导论"
                loading="lazy"
                decoding="async"
                className="w-full h-auto block"
              />
            </div>
            <div className="rounded-xl overflow-hidden bg-[#08131E]">
              <img
                src="/assets/transport-cover.webp"
                alt="最优运输理论"
                loading="lazy"
                decoding="async"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Roadshow Editorial Directory — Hairline-Divided 2-Column Layout */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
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
                className="scroll-mt-20 py-9 border-t border-black/[0.08] flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h2 className="font-editorial text-[24px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                      {item.name}
                    </h2>
                    {item.nameEn && (
                      <span className="font-display-en text-[15.5px] italic text-[#6E6E73]">
                        {item.nameEn}
                      </span>
                    )}
                  </div>
                  <p className="text-[15px] leading-[1.82] text-[#515154]">{noWidow(item.desc)}</p>
                </div>

                <div>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1F4E5F] hover:text-[#163A47] transition-colors"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to={item.href}
                      className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#1F4E5F] hover:text-[#163A47] transition-colors"
                    >
                      <span>{item.ctaLabel}</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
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
