import { useState } from 'react';
import { ArrowUpRight, Check, ChevronRight, Copy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { IN_PROGRESS_ITEMS, LIFE_RECENT_ISSUES, PROJECT_PRODUCTS, SENECON_PRODUCTS } from '../data/senciumData';
import { SenciumMark } from '../components/SenciumMark';
import { noWidow } from '../utils/typography';

interface AboutPageProps {
  onOpenWechat: () => void;
  onOpenFeedback: () => void;
}

export function ProgressSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section
      id="in-progress"
      className={`bg-white scroll-mt-16 ${standalone ? 'py-20 sm:py-24' : 'py-20 sm:py-24'}`}
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        <div className="max-w-2xl mb-10 space-y-2">
          <Heading className="font-editorial text-[32px] sm:text-[38px] font-bold tracking-[-0.025em]">
            近期工作
          </Heading>
          <p className="text-[15.5px] leading-[1.75] text-[#515154]">
            正在持续编撰和增补中的讲义、文献观察与医学参考条目。
          </p>
        </div>

        <div className="divide-y divide-black/[0.08] border-t border-b border-black/[0.08]">
          {IN_PROGRESS_ITEMS.map((item) => {
            const inner = (
              <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline group hover:bg-[#F5F5F7]/70 px-3 -mx-3 rounded-xl transition-colors">
                <div className="md:col-span-2 text-[13px] text-[#1F4E5F] font-semibold">
                  {item.stage}
                </div>
                <div className="md:col-span-2 text-[13px] text-[#6E6E73]">{item.domain}</div>
                <div className="md:col-span-7 space-y-1">
                  <h3 className="font-editorial text-[19px] font-bold text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.75] text-[#515154]">{noWidow(item.detail)}</p>
                </div>
                <div className="hidden md:flex md:col-span-1 justify-end text-[#6E6E73] group-hover:text-[#1F4E5F] transition-colors">
                  {item.external ? (
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  )}
                </div>
              </div>
            );

            return item.external ? (
              <a key={item.id} href={item.href} target="_blank" rel="noreferrer" className="block">
                {inner}
              </a>
            ) : (
              <Link key={item.id} to={item.href} className="block">
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutPage({ onOpenWechat, onOpenFeedback }: AboutPageProps) {
  const [copiedFeed, setCopiedFeed] = useState<'life' | 'blogs' | null>(null);

  const handleCopyFeed = async (key: 'life' | 'blogs', url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedFeed(key);
      window.setTimeout(() => setCopiedFeed(null), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <div className="bg-white text-[#1D1D1F]">
      {/* Manifesto & Study Photography */}
      <section id="manifesto" className="max-w-[1320px] mx-auto px-6 sm:px-10 pt-20 pb-20 sm:pt-24 sm:pb-24 scroll-mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <SenciumMark className="h-8 w-8 text-[#1D1D1F]" />
              <span className="font-display-en text-[18px] italic text-[#1F4E5F]">
                Sencium
              </span>
            </div>

            <h1 className="font-editorial text-[30px] sm:text-[40px] [text-wrap:balance] font-bold leading-[1.18] tracking-[-0.025em]">
              椿，一种生长迅速而无用的树木。
            </h1>

            <p className="font-editorial text-[20px] sm:text-[22px] font-semibold text-[#1F4E5F]">
              自由生长，认真求知，热爱生活。
            </p>

            <div className="space-y-4 text-[16px] leading-[1.85] text-[#515154]">
              <p>
                {noWidow(
                  '申椿（Sencium）面向青年学者与认真阅读的普通读者。在求学和人生的早春，好奇心应当走在功利计算前面——先广泛地看、自由地想，把早年的精力留给真正感兴趣的问题，同时守住对具体生活的热爱。',
                )}
              </p>
              <p>
                {noWidow(
                  '面对治学与世事的起伏，我们信奉陶渊明的诗句：「纵浪大化中，不喜亦不惧。应尽便须尽，无复独多虑。」凡值得动笔和动手的事，倾力做到力所能及的最好；做完以后从容收笔，把余下的交给时间。',
                )}
              </p>
              <p>
                {noWidow(
                  '沿着这份心意，申椿一面编印《申椿生活季刊》，与普通读者一起把世界看明白、把日常过踏实；一面持续整理开放课程讲义、实证方法、经典原典与医学、数术、物理等实用工具。',
                )}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] aspect-[16/10] bg-[#F5F5F7]">
              <img
                src="/images/about-study.jpg"
                alt="申椿书桌"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Core Values — Open Editorial Columns on Cool Neutral Band */}
      <section className="bg-[#F5F5F7] py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="max-w-xl mb-12 space-y-2">
            <h2 className="font-editorial text-[32px] sm:text-[36px] font-bold tracking-[-0.025em]">
              申椿的理念
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-black/[0.08]">
            {[
              {
                title: '如椿生长',
                desc: '让好奇心走在功利计算前面，不急于证明有用，把早年的心力留给宽广而自由的探索。',
              },
              {
                title: '纵浪大化',
                desc: '「纵浪大化中，不喜亦不惧。」在世事起伏与外部喧嚣里保持平常心，不迎合风向，也不自乱阵脚。',
              },
              {
                title: '应尽便尽',
                desc: '「应尽便须尽，无复独多虑。」凡值得动笔和动手的事，倾力做到力所能及的最好，余下的交给时间。',
              },
              {
                title: '明理近人',
                desc: '严格的理性训练与对具体生活的体恤从不冲突；把复杂的机制讲清楚，终究是为了理解真实的人。',
              },
            ].map((v) => (
              <div
                key={v.title}
                className="py-6 sm:py-4 lg:px-8 first:lg:pl-0 last:lg:pr-0 space-y-3"
              >
                <h3 className="font-editorial text-[22px] font-bold tracking-[-0.015em] text-[#1D1D1F]">
                  {v.title}
                </h3>
                <p className="text-[14.5px] leading-[1.8] text-[#515154]">{noWidow(v.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In Progress */}
      <ProgressSection />

      {/* Product Index — Clean Grouped White Directories on Cool Neutral Band */}
      <section id="ecosystem" className="bg-[#F5F5F7] py-20 sm:py-24 scroll-mt-16">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 space-y-12">
          <div className="space-y-2">
            <h2 className="font-editorial text-[32px] sm:text-[38px] font-bold tracking-[-0.025em]">
              产品索引
            </h2>
            <p className="text-[15.5px] text-[#515154]">
              按「生活季刊」「项目」与「经济学研究」分列全部公开站点与专栏入口。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                label: '生活季刊',
                items: LIFE_RECENT_ISSUES.map((iss) => ({
                  name: `${iss.issueNumber}：${iss.title}`,
                  desc: iss.subtitle,
                  href: iss.href,
                  external: true,
                })),
              },
              { label: '项目', items: PROJECT_PRODUCTS },
              { label: '经济学研究', items: SENECON_PRODUCTS },
            ].map((group) => (
              <div key={group.label} className="space-y-4">
                <h3 className="font-editorial text-[20px] font-bold text-[#1F4E5F]">
                  {group.label}
                </h3>
                <div className="rounded-2xl bg-white shadow-[0_2px_16px_rgba(0,0,0,0.04)] divide-y divide-black/[0.06] overflow-hidden">
                  {group.items.map((p) => {
                    const rowInner = (
                      <div className="p-6 space-y-1.5 group hover:bg-[#FAFAFC] transition-colors">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-editorial text-[18.5px] font-bold text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                            {p.name}
                          </span>
                          {p.external ? (
                            <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F] shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F] shrink-0" aria-hidden="true" />
                          )}
                        </div>
                        <p className="text-[13.5px] leading-[1.72] text-[#515154]">{noWidow(p.desc)}</p>
                      </div>
                    );

                    return p.external ? (
                      <a
                        key={p.name}
                        href={p.href}
                        target="_blank"
                        rel="noreferrer"
                        className="block no-underline"
                      >
                        {rowInner}
                      </a>
                    ) : (
                      <Link key={p.name} to={p.href} className="block no-underline">
                        {rowInner}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect */}
      <section id="connect" className="bg-white py-20 sm:py-24 scroll-mt-16">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-editorial text-[32px] font-bold tracking-[-0.02em]">联系与同行</h2>
            <p className="text-[15.5px] leading-[1.8] text-[#515154]">
              教材勘误、词条纠错、文献荐读或学术交流，可通过微信公众号
              <span className="whitespace-nowrap">「申椿」</span>（微信号：
              <span className="font-mono-tab text-[#1D1D1F]">{SITE_CONFIG.wechatId}</span>
              ）或站内反馈表单联系。
            </p>
            {SITE_CONFIG.contactEmail && (
              <div className="text-[14px] text-[#515154]">
                电子邮箱：
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="font-mono-tab text-[#1F4E5F] underline underline-offset-4 ml-1"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </div>
            )}
            <div className="pt-2 flex flex-wrap gap-3 text-[13.5px]">
              <button
                type="button"
                onClick={onOpenFeedback}
                className="press-scale px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white font-medium cursor-pointer hover:bg-[#333336] transition-colors"
              >
                提交反馈
              </button>
              <button
                type="button"
                onClick={onOpenWechat}
                className="press-scale px-5 py-2.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] font-medium cursor-pointer hover:bg-[#E8E8ED] transition-colors"
              >
                查看公众号二维码
              </button>
            </div>

            <div className="pt-5 mt-2 border-t border-black/[0.08] space-y-2.5">
              <div className="text-[12.5px] font-semibold text-[#1D1D1F]">RSS 订阅</div>
              {[
                { key: 'life' as const, label: '生活季刊', url: `${SITE_CONFIG.urls.life}rss.xml` },
                { key: 'blogs' as const, label: '主站随笔', url: 'https://sencium.org/rss.xml' },
              ].map((feed) => (
                <div
                  key={feed.key}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F5F5F7] px-4 py-2.5 text-[13px]"
                >
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="font-medium text-[#1D1D1F] shrink-0">{feed.label}</span>
                    <a
                      href={feed.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-tab text-[#1F4E5F] hover:text-[#163A47] truncate no-underline"
                    >
                      {feed.url}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyFeed(feed.key, feed.url)}
                    className="press-scale inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-[#1D1D1F] hover:bg-[#EBEBF0] text-[12px] font-medium cursor-pointer shrink-0 transition-colors"
                  >
                    {copiedFeed === feed.key ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1F4E5F]" aria-hidden="true" />
                        <span>已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#515154]" aria-hidden="true" />
                        <span>复制</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden shadow-[0_16px_44px_rgba(0,0,0,0.08)] bg-[#0B0C0E]">
              <img
                src="/wechat-sencium.png"
                alt="申椿 Sencium 微信公众号名片"
                loading="lazy"
                decoding="async"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
