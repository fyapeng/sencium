import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LAO_ERA_TOPICS, LAO_TIMELINE } from '../data/senciumData';

export function LaoPage() {
  const [yearIdx, setYearIdx] = useState(3);
  const [eraTopicIdx, setEraTopicIdx] = useState(0);
  const current = LAO_TIMELINE[yearIdx];
  const currentEraTopic = LAO_ERA_TOPICS[eraTopicIdx];

  return (
    <div className="bg-[#F4F0E6] text-[#1C1915]">
      {/* Header Band */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-14 pb-20 border-b border-[#1C1915]/12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="font-editorial text-[14px] font-bold px-2.5 py-0.5 rounded-full bg-[#9A6F3E]/12 text-[#9A6F3E]">
                衰老
              </span>
              <span className="font-mono-tab text-[11px] tracking-[0.2em] uppercase text-[#7A6E5D]">
                AGING, TIME &amp; RENEWAL
              </span>
            </div>
            <h1 className="font-editorial text-[26px] sm:text-[34px] lg:text-[36px] font-bold leading-[1.3] tracking-[-0.02em] [text-wrap:balance]">
              对抗时间的两种方式：<br />看清长寿社会，也保持头脑年轻。
            </h1>
            <p className="text-[15.5px] leading-[1.85] text-[#5C5346] max-w-2xl">
              衰老不只是皱纹与养老金报表，也发生在人因路径依赖而“跟不上时代”、拒绝做回新手的那一刻。这一卷既观测百年人口跃迁，也讨论如何在剧变时代接纳新事物。
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-[13px] font-medium text-[#9A6F3E]">
              <a
                href="https://lao.sencium.org/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#9A6F3E] text-[#F4F0E6] hover:opacity-90 transition-opacity"
              >
                进入「衰老」与时代专题 ↗
              </a>
              <a href="#era-shift" className="underline underline-offset-4">时代与新事物</a>
              <a href="#longevity" className="underline underline-offset-4">长寿社会</a>
              <a href="#care" className="underline underline-offset-4">照护与岁月书影</a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3.6] rounded-2xl overflow-hidden border border-[#1C1915]/12">
              <img
                src="/images/life-lao.jpg"
                alt="古柏年轮与砂岩"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* New Interactive Module: 时代与新事物（对抗认知衰老） */}
      <section id="era-shift" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20 border-b border-[#1C1915]/12">
        <div className="max-w-2xl mb-10 space-y-2">
          <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#9A6F3E]">
            时代与新事物（对抗认知衰老）
          </div>
          <h2 className="font-editorial text-[30px] sm:text-[36px] font-bold">
            在剧变时代，人怎样才算“没有变老”？
          </h2>
          <p className="text-[15px] text-[#5C5346]">
            面对层出不穷的 AI 工具、新的研究范式与代际语境，讨论如何在“跟不上时代”的焦虑和“保持初心”之间找到平衡。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-2.5">
            {LAO_ERA_TOPICS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setEraTopicIdx(idx)}
                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  eraTopicIdx === idx
                    ? 'bg-[#1C1915] text-[#F4F0E6] border-[#1C1915]'
                    : 'bg-[#FAF7F0] text-[#5C5346] border-[#1C1915]/12 hover:border-[#9A6F3E]'
                }`}
              >
                <div className="font-editorial text-[16px] font-semibold">{t.label}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            <motion.div
              key={currentEraTopic.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="rounded-2xl bg-[#FAF7F0] border border-[#1C1915]/12 p-8 sm:p-10 space-y-5"
            >
              <span className="font-mono-tab text-[12px] uppercase tracking-widest text-[#9A6F3E]">
                COGNITIVE AGILITY · {currentEraTopic.label}
              </span>
              <h3 className="font-editorial text-[24px] font-bold leading-snug">
                {currentEraTopic.title}
              </h3>
              <p className="text-[16px] leading-[1.85] text-[#5C5346]">{currentEraTopic.body}</p>
              <div className="pt-4 border-t border-[#1C1915]/10 text-[14px] font-medium text-[#1C1915]">
                小结：{currentEraTopic.takeaway}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sub-channel 2: NYT-style Interactive Century Timeline */}
      <section id="longevity" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20 border-b border-[#1C1915]/12">
        <div className="max-w-2xl mb-12 space-y-2">
          <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#9A6F3E]">
            长寿社会（互动时间轴）
          </div>
          <h2 className="font-editorial text-[30px] sm:text-[36px] font-bold">
            1900 → 2050：百年寿命跃迁图谱
          </h2>
          <p className="text-[15px] text-[#5C5346]">
            拨动年份刻度，观察人类如何从“活到古稀是稀事”步入深度老龄化社会。
          </p>
        </div>

        <div className="relative mb-10">
          <div className="grid grid-cols-5 gap-2 sm:gap-4">
            {LAO_TIMELINE.map((item, idx) => {
              const active = yearIdx === idx;
              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setYearIdx(idx)}
                  className={`py-4 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1C1915] text-[#F4F0E6] border-[#1C1915] shadow-md'
                      : 'bg-[#FAF7F0] text-[#5C5346] border-[#1C1915]/12 hover:border-[#9A6F3E]'
                  }`}
                >
                  <div className="font-mono-tab text-[18px] sm:text-[22px] font-bold">
                    {item.year}
                  </div>
                  <div className="text-[12px] opacity-75 mt-1 hidden sm:block">
                    {item.chinaLifeExp}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={current.year}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl bg-[#FAF7F0] border border-[#1C1915]/12 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 border-b lg:border-b-0 lg:border-r border-[#1C1915]/12 pb-6 lg:pb-0 lg:pr-8">
            <div>
              <div className="text-[12px] text-[#7A6E5D]">全球预期寿命</div>
              <div className="font-editorial text-[28px] font-bold text-[#9A6F3E] mt-1">
                {current.globalLifeExp}
              </div>
            </div>
            <div>
              <div className="text-[12px] text-[#7A6E5D]">中国预期寿命</div>
              <div className="font-editorial text-[28px] font-bold text-[#1C1915] mt-1">
                {current.chinaLifeExp}
              </div>
            </div>
            <div className="col-span-2 pt-2 border-t border-[#1C1915]/10">
              <div className="text-[12px] text-[#7A6E5D]">65 岁及以上人口占比参考</div>
              <div className="font-mono-tab text-[18px] font-semibold mt-1">
                {current.aged65Share}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono-tab text-[12px] uppercase tracking-widest text-[#9A6F3E]">
              DECADE SNAPSHOT · {current.year}
            </span>
            <h3 className="font-editorial text-[24px] font-bold leading-snug">
              {current.headline}
            </h3>
            <p className="text-[15px] leading-[1.8] text-[#5C5346]">{current.note}</p>
          </div>
        </motion.div>
      </section>

      {/* Sub-channel 3: 照护与岁月书影 */}
      <section id="care" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#1C1915]/12">
          <div className="lg:col-span-4 space-y-3">
            <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#9A6F3E]">
              照护与尊严
            </div>
            <h2 className="font-editorial text-[30px] font-bold">家庭、市场与长期照护</h2>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="font-editorial text-[20px] font-bold">当父母开始需要被照顾</h3>
              <p className="text-[15px] leading-[1.8] text-[#5C5346]">
                衰老常常不是突然来临的，而是从一次小跌倒、重复问同一个问题、或者厨房里忘记关火开始。非正式照护（Informal Care）消耗的不仅是家庭收入，更是成年子女的情感秩序与职业选择。
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-editorial text-[20px] font-bold">长期照护保险与经济学</h3>
              <p className="text-[15px] leading-[1.8] text-[#5C5346]">
                为什么商业长期照护保险在全世界都卖不好？这背后既有动态逆向选择，也有代际信任与“政府/子女兜底”预期。深入的制度与计量讨论可前往{' '}
                <Link to="/research#healthecon" className="text-[#9A6F3E] underline underline-offset-4">
                  健康经济学专题 →
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div id="time-notes" className="pt-16">
          <div className="mb-10 space-y-2">
            <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#9A6F3E]">
              岁月书影
            </div>
            <h2 className="font-editorial text-[30px] font-bold">关于时间与晚年的银幕和书页</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                type: 'CINEMA · 1953',
                title: '小津安二郎《东京物语》',
                desc: '“这城市太大了，真要是走散了，可怎么办。” 用极平静的固定机位，拍尽父母在儿女忙碌生活中的体面退场。',
              },
              {
                type: 'BOOK · 1970',
                title: '波伏娃《论老年》',
                desc: '一部极诚实的社会学与哲学调查，追问现代工业社会为何把老年人驱逐出共同体视野，以及人如何在晚年保持主体性。',
              },
              {
                type: 'ESSAY · 1998',
                title: '黑泽明《梦》与《袅袅夕阳情》',
                desc: '老师傅与学生们年年聚首的仪式感，让人看见尊严并不在于永不衰老，而在于被长久地记住与尊重。',
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-2xl bg-[#FAF7F0] border border-[#1C1915]/12 p-7 space-y-3 hover:border-[#9A6F3E] transition-colors"
              >
                <div className="font-mono-tab text-[12px] text-[#9A6F3E]">{c.type}</div>
                <h3 className="font-editorial text-[21px] font-bold">{c.title}</h3>
                <p className="text-[14px] leading-[1.78] text-[#5C5346]">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
