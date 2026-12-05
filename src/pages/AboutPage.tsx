import { ArrowUpRight } from 'lucide-react';
import { ECOSYSTEM_PLATFORMS, IN_PROGRESS_ITEMS } from '../data/senciumData';
import { SenciumMark } from '../components/SenciumMark';

interface AboutPageProps {
  onOpenWechat: () => void;
}

export function ProgressSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section id="in-progress" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20 border-b border-[#141413]/10">
      <div className="max-w-2xl mb-10 space-y-2">
        <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
          IN PROGRESS · 正在做
        </div>
        <Heading className="font-editorial text-[32px] font-bold">最近在推进的事</Heading>
        <p className="text-[15px] leading-[1.75] text-[#575652]">
          把正在编写的教材、开放研究专题与长期临床阅读笔记放在这里。
        </p>
      </div>

      <div className="divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10">
        {IN_PROGRESS_ITEMS.map((item) => (
          <div
            key={item.id}
            className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
          >
            <div className="md:col-span-2 font-mono-tab text-[12px] text-[#C96442] uppercase tracking-wider">
              {item.stage}
            </div>
            <div className="md:col-span-2 text-[13px] text-[#7A7872]">{item.domain}</div>
            <div className="md:col-span-8 space-y-1">
              <h3 className="font-editorial text-[19px] font-bold">{item.title}</h3>
              <p className="text-[14px] leading-[1.75] text-[#575652]">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutPage({ onOpenWechat }: AboutPageProps) {
  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      {/* Manifesto & Study Photography */}
      <section id="manifesto" className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-16 pb-20 border-b border-[#141413]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <SenciumMark className="h-10 w-10 text-[#141413]" />
              <span className="font-mono-tab text-[12px] tracking-[0.2em] uppercase text-[#C96442]">
                ABOUT SENCIUM · .ORG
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
                我们从经济学与健康经济学出发，同时向「生、老、病、死」四重生命境遇敞开——在清醒地理解世界、健康、有限与日常的同时，与同路人一道温和而热烈地生活。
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
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
          <div className="max-w-xl mb-12 space-y-2">
            <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
              CORE VALUES
            </div>
            <h2 className="font-editorial text-[32px] font-bold">申椿的四个精神刻度</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                title: '如椿生长',
                en: 'Vitality First',
                desc: '让好奇心走在功利标尺之前，把年轻的岁月留给自由而丰沛的生长。',
              },
              {
                num: '02',
                title: '尽心而后释怀',
                en: 'Wholeheartedness',
                desc: '「应尽便须尽，无复独多虑。」对作品倾尽全力，对结果坦然放手。',
              },
              {
                num: '03',
                title: '纵浪大化',
                en: 'Equanimity',
                desc: '「纵浪大化中，不喜亦不惧。」在顺逆与喧嚣中保持温和而沉静的定力。',
              },
              {
                num: '04',
                title: '以理解赴生活',
                en: 'Clarity Toward Life',
                desc: '严谨的学术训练与对具体人间日常的热爱，从不彼此冲突。',
              },
            ].map((v) => (
              <div
                key={v.num}
                className="rounded-2xl bg-[#FAF9F5] border border-[#141413]/10 p-7 space-y-3"
              >
                <div className="font-mono-tab text-[12px] text-[#C96442]">{v.num} · {v.en}</div>
                <h3 className="font-editorial text-[22px] font-bold">{v.title}</h3>
                <p className="text-[14px] leading-[1.78] text-[#575652]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In Progress (正在做) */}
      <ProgressSection />

      {/* Ecosystem & WeChat Card */}
      <section id="ecosystem" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20 border-b border-[#141413]/10">
        <div className="mb-10 space-y-2">
          <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#7A7872]">
            ECOSYSTEM &amp; SUBDOMAINS
          </div>
          <h2 className="font-editorial text-[32px] font-bold">开放站点矩阵</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ECOSYSTEM_PLATFORMS.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 p-6 space-y-2.5 hover:border-[#C96442] transition-colors group"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tab text-[12px] text-[#C96442]">{p.en}</span>
                <ArrowUpRight className="w-4 h-4 text-[#7A7872] group-hover:text-[#141413]" />
              </div>
              <h3 className="font-editorial text-[19px] font-bold">{p.name}</h3>
              <p className="text-[14px] leading-[1.7] text-[#575652]">{p.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Connect */}
      <section id="connect" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
              CONNECT
            </div>
            <h2 className="font-editorial text-[32px] font-bold">联系与同行</h2>
            <p className="text-[15px] leading-[1.8] text-[#575652]">
              教材勘误、文献荐读、协作者投稿与日常交流，欢迎通过微信公众号「申椿」（ID：<span className="font-mono-tab text-[#141413]">sencium</span>）联络。
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-[14px]">
              <button
                type="button"
                onClick={onOpenWechat}
                className="px-5 py-2.5 rounded-full bg-[#141413] text-[#FAF9F5] font-medium cursor-pointer"
              >
                打开名片弹窗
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
