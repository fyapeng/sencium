import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { IN_PROGRESS_ITEMS, SENECON_PRODUCTS, SENLIFE_PRODUCTS } from '../data/senciumData';
import { SenciumMark } from '../components/SenciumMark';

interface AboutPageProps {
  onOpenWechat: () => void;
  onOpenFeedback: () => void;
}

export function ProgressSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section id="in-progress" className="max-w-[1320px] mx-auto px-6 sm:px-10 py-20 border-b border-[#141413]/10">
      <div className="max-w-2xl mb-10 space-y-2">
        <Heading className="font-editorial text-[32px] font-bold">近期工作</Heading>
        <p className="text-[15px] leading-[1.75] text-[#575652]">
          持续增补的课程讲义、学科观察与医学参考内容。
        </p>
      </div>

      <div className="divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10">
        {IN_PROGRESS_ITEMS.map((item) => {
          const inner = (
            <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline group hover:bg-[#F0EFEA]/60 px-3 transition-colors">
              <div className="md:col-span-2 text-[13px] text-[#C96442] font-medium">
                {item.stage}
              </div>
              <div className="md:col-span-2 text-[13px] text-[#7A7872]">{item.domain}</div>
              <div className="md:col-span-7 space-y-1">
                <h3 className="font-editorial text-[19px] font-bold group-hover:text-[#C96442] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.75] text-[#575652]">{item.detail}</p>
              </div>
              <div className="md:col-span-1 md:text-right text-[#7A7872] group-hover:text-[#141413]">
                {item.external ? (
                  <ArrowUpRight className="w-4 h-4 inline" />
                ) : (
                  <ArrowRight className="w-4 h-4 inline" />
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
    </section>
  );
}

export function AboutPage({ onOpenWechat, onOpenFeedback }: AboutPageProps) {
  const allProducts = [...SENLIFE_PRODUCTS, ...SENECON_PRODUCTS];

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* Manifesto & Study Photography */}
      <section id="manifesto" className="max-w-[1320px] mx-auto px-6 sm:px-10 pt-16 pb-20 border-b border-[#141413]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <SenciumMark className="h-9 w-9 text-[#141413]" />
              <span className="font-display-en text-[16px] italic text-[#C96442]">
                About Sencium
              </span>
            </div>

            <h1 className="font-editorial text-[28px] sm:text-[36px] [text-wrap:balance] font-bold leading-[1.2] tracking-[-0.02em]">
              椿，一种生长迅速而无用的树木。
            </h1>

            <div className="space-y-4 text-[16px] leading-[1.85] text-[#575652]">
              <p>
                申椿（Sencium）是一个面向青年学者与当代思考者的独立研究与知识组织。在求学与人生的早春，旺盛的生命力与自由的好奇心先于一切功利衡量——先去广泛地看、自由地想、迅速地成长，并始终保有对生活的热爱。
              </p>
              <p>
                面对治学与世事的起伏，申椿秉持陶渊明式的平和与定力：「纵浪大化中，不喜亦不惧。应尽便须尽，无复独多虑。」凡值得完成之事，全神贯注、竭尽全力；而后从容收笔，将余下的交给时间。
              </p>
              <p>
                围绕「岁年春秋（SenLife）」与「经济学研究（SenEcon）」两条脉络，我们一方面提供开放课程、实证工具与健康经济学文献观察，一方面以医学参考、传统历术与跨学科读本照见具体的人间日常。
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#141413]/10 aspect-[16/10]">
              <img
                src="/images/about-study.jpg"
                alt="申椿书桌"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Core Values */}
      <section className="bg-[#F0EFEA] py-20 border-b border-[#141413]/10">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="max-w-xl mb-12 space-y-2">
            <h2 className="font-editorial text-[32px] font-bold">申椿的四个精神刻度</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: '如椿生长',
                desc: '让好奇心走在功利标尺之前，把年轻的岁月留给自由而丰沛的生长。',
              },
              {
                title: '尽心而后释怀',
                desc: '「应尽便须尽，无复独多虑。」对作品倾尽全力，对结果坦然放手。',
              },
              {
                title: '纵浪大化',
                desc: '「纵浪大化中，不喜亦不惧。」在顺逆与喧嚣中保持温和而沉静的定力。',
              },
              {
                title: '以理解赴生活',
                desc: '严谨的学术训练与对具体人间日常的热爱，从不彼此冲突。',
              },
            ].map((v) => (
              <div
                key={v.title}
                className="rounded-2xl bg-[#FAF9F5] border border-[#141413]/10 p-7 space-y-3"
              >
                <h3 className="font-editorial text-[22px] font-bold">{v.title}</h3>
                <p className="text-[14px] leading-[1.78] text-[#575652]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In Progress */}
      <ProgressSection />

      {/* Product Index */}
      <section id="ecosystem" className="max-w-[1320px] mx-auto px-6 sm:px-10 py-20 border-b border-[#141413]/10">
        <div className="mb-10 space-y-2">
          <h2 className="font-editorial text-[32px] font-bold">产品索引</h2>
          <p className="text-[15px] text-[#575652]">
            岁年春秋与经济学研究旗下的全部独立站点与项目入口。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {allProducts.map((p) => {
            const inner = (
              <>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-[19px] font-bold group-hover:text-[#C96442] transition-colors">
                    {p.name}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#141413] shrink-0" />
                </div>
                <p className="text-[13.5px] leading-[1.72] text-[#575652]">{p.desc}</p>
              </>
            );

            return p.external ? (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 p-6 space-y-2.5 hover:border-[#C96442] transition-colors group"
              >
                {inner}
              </a>
            ) : (
              <Link
                key={p.name}
                to={p.href}
                className="rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 p-6 space-y-2.5 hover:border-[#C96442] transition-colors group"
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Connect */}
      <section id="connect" className="max-w-[1320px] mx-auto px-6 sm:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-editorial text-[32px] font-bold">联系与同行</h2>
            <p className="text-[15px] leading-[1.8] text-[#575652]">
              教材勘误、词条纠错、文献荐读与学术交流，欢迎通过微信公众号「申椿」（ID：
              <span className="font-mono-tab text-[#141413]"> {SITE_CONFIG.wechatId} </span>
              ）或站内反馈面板联络。
            </p>
            {SITE_CONFIG.contactEmail && (
              <div className="text-[14px] text-[#575652]">
                电子邮箱：
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-mono-tab text-[#141413] underline ml-1">
                  {SITE_CONFIG.contactEmail}
                </a>
              </div>
            )}
            <div className="pt-2 flex flex-wrap gap-3 text-[13.5px]">
              <button
                type="button"
                onClick={onOpenFeedback}
                className="px-5 py-2.5 rounded-full bg-[#141413] text-[#FAF9F5] font-medium cursor-pointer hover:opacity-88"
              >
                提交反馈
              </button>
              <button
                type="button"
                onClick={onOpenWechat}
                className="px-5 py-2.5 rounded-full border border-[#141413]/20 font-medium cursor-pointer hover:bg-black/5"
              >
                查看公众号二维码
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-[#141413]/12 bg-[#0B0F14]">
              <img
                src="/wechat-sencium.png"
                alt="申椿 Sencium 微信公众号名片"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
