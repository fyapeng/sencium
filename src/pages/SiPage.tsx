import { useState } from 'react';
import { motion } from 'framer-motion';
import { TAO_THREE_VOICES } from '../data/senciumData';

export function SiPage() {
  const [voiceIdx, setVoiceIdx] = useState(2); // Default to 神 (Spirit)
  const currentVoice = TAO_THREE_VOICES[voiceIdx];

  return (
    <div className="bg-[#0B0F14] text-[#EDECE7] min-h-screen">
      {/* Nocturnal Horizon Hero */}
      <section className="relative min-h-[68vh] flex items-end overflow-hidden border-b border-white/10">
        <img
          src="/images/life-si.jpg"
          alt="暮色海平线"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,15,20,0.3) 0%, rgba(11,15,20,0.65) 55%, #0B0F14 100%)',
          }}
        />
        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-6 sm:px-10 pb-16 pt-28 space-y-5">
          <div className="inline-flex items-center gap-2.5">
            <span className="font-editorial text-[14px] font-bold px-2.5 py-0.5 rounded-full bg-[#C96442]/20 text-[#C96442]">
              死亡
            </span>
            <span className="font-mono-tab text-[11px] tracking-[0.22em] uppercase text-[#9E9B93]">
              FINITUDE, RISK &amp; CHOICE
            </span>
          </div>
          <h1 className="font-editorial text-[26px] sm:text-[36px] font-bold leading-[1.3] tracking-[-0.02em] max-w-3xl [text-wrap:balance]">
            凝视有限的边界，<br />然后不再被“影子”和后悔追赶。
          </h1>
          <div className="flex flex-wrap items-center gap-5 pt-2 text-[13px] text-[#B8B4AA]">
            <a
              href="https://si.sencium.org/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C96442] text-[#0B0F14] font-medium hover:opacity-90 transition-opacity"
            >
              进入「死亡教育」专题 ↗
            </a>
            <a href="#finitude" className="underline underline-offset-4 hover:text-[#EDECE7]">有限与告别（《形影神》）</a>
            <a href="#scale-of-mortality" className="underline underline-offset-4 hover:text-[#EDECE7]">风险、稀缺与抉择</a>
            <a href="#dahua-reading" className="underline underline-offset-4 hover:text-[#EDECE7]">大化书单</a>
          </div>
        </div>
      </section>

      {/* Sub-channel 1: 陶渊明《形影神》三声部互动剧场 */}
      <section id="finitude" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-24 border-b border-white/10">
        <div className="max-w-2xl mb-12 space-y-3">
          <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
            有限与告别
          </div>
          <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold">
            陶渊明《形影神》三声部读解
          </h2>
          <p className="text-[15px] leading-[1.75] text-[#9E9B93]">
            「纵浪大化中，不喜亦不惧。应尽便须尽，无复独多虑。」出自陶渊明组诗的终篇《神释》。点击切换三个声音，看见焦虑的源头与最终的松弛。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 flex lg:flex-col gap-3">
            {TAO_THREE_VOICES.map((v, idx) => {
              const active = voiceIdx === idx;
              return (
                <button
                  key={v.key}
                  type="button"
                  onClick={() => setVoiceIdx(idx)}
                  className={`flex-1 text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#151C25] border-[#C96442] text-[#EDECE7]'
                      : 'bg-transparent border-white/10 text-[#9E9B93] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-art text-[30px] text-[#C96442] leading-none">{v.char}</span>
                    <div>
                      <div className="font-editorial text-[16px] font-bold">{v.title.split(' · ')[0]}</div>
                      <div className="text-[12px] opacity-75 mt-0.5 hidden sm:block">{v.title.split(' · ')[1]}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <motion.div
              key={currentVoice.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl bg-[#12171F] border border-white/10 p-8 sm:p-12 space-y-6"
            >
              <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#C96442]">
                VOICE OF {currentVoice.key.toUpperCase()}
              </div>
              <h3 className="font-editorial text-[26px] font-bold">{currentVoice.title}</h3>
              <blockquote className="font-editorial text-[20px] sm:text-[22px] leading-[1.85] text-[#EDECE7] pl-5 border-l-2 border-[#C96442]">
                {currentVoice.original}
              </blockquote>
              <p className="text-[16px] leading-[1.85] text-[#B8B4AA]">
                {currentVoice.commentary}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sub-channel 2: 死亡的尺度 */}
      <section id="scale-of-mortality" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-24 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
              风险、稀缺与抉择
            </div>
            <h2 className="font-editorial text-[32px] font-bold leading-snug">
              有限性与选择：为什么我们总为没选的路后悔？
            </h2>
            <p className="text-[15px] leading-[1.85] text-[#9E9B93]">
              经济学的底色是稀缺，生命的底色是有限。无论是生命统计价值（VSL）、临终前末期医疗资源的集中配置，还是个人在医学与经济学之间的专业分岔，本质上都在面对同一个问题：有限的时间只允许走一条真实的路径，承认代价，才能把当下走实。
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/10">
              <div>
                <div className="font-editorial text-[30px] font-bold text-[#EDECE7]">~25%</div>
                <div className="text-[13px] text-[#9E9B93] mt-1">高龄医保支出常集中于生命末期</div>
              </div>
              <div>
                <div className="font-editorial text-[30px] font-bold text-[#C96442]">No Regret</div>
                <div className="text-[13px] text-[#9E9B93] mt-1">把选择后的力气用来耕耘，而非反刍</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3]">
              <img
                src="/images/the-life-manuscript.png"
                alt="揉皱的手稿与大地"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sub-channel 3: 大化书单 */}
      <section id="dahua-reading" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-24">
        <div className="mb-12 space-y-2">
          <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
            大化书单
          </div>
          <h2 className="font-editorial text-[32px] font-bold">教人清醒、也教人温和告别的四本书</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              author: '米歇尔·德·蒙田',
              book: '《哲学就是学习死亡》',
              quote: '谁教会人死亡，谁就教会人生活。对有限的坦然，能把人从无数琐碎的恐惧和虚荣里解放出来。',
            },
            {
              author: '阿图·葛文德',
              book: '《最好的告别》（Being Mortal）',
              quote: '一名外科医生写下的现代医疗反思：医学的目标不是用管子维持心脏跳动，而是守住人至死为止的自主与尊严。',
            },
            {
              author: '庄子',
              book: '《庄子·大宗师 / 至乐》',
              quote: '“鼓盆而歌”并非薄情，而是看清聚散皆有定数后，对生命气化流转的一声长叹与祝颂。',
            },
            {
              author: '阿尔贝·加缪',
              book: '《婚礼集 · 夏天》',
              quote: '唯有在正视荒诞与有限之后，地中海正午的阳光、海水和苦艾草的香气才变得如此令人战栗地真实。',
            },
          ].map((b) => (
            <div
              key={b.book}
              className="rounded-2xl bg-[#12171F] border border-white/10 p-8 space-y-3"
            >
              <div className="font-mono-tab text-[12px] text-[#C96442]">{b.author}</div>
              <h3 className="font-editorial text-[22px] font-bold">{b.book}</h3>
              <p className="text-[15px] leading-[1.8] text-[#B8B4AA]">{b.quote}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
