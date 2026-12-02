import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SHENG_MEMOS } from '../data/senciumData';

export function ShengPage() {
  const [memoIdx, setMemoIdx] = useState(0);
  const [activeCohort, setActiveCohort] = useState<'1970s' | '1990s' | '2020s'>('2020s');

  const cohortData = {
    '1970s': {
      tfr: '2.6–3.8',
      note: '大家庭与同辈竞争并存，教育资源向基础识字与初等教育扩展。',
      barWidth: '82%',
    },
    '1990s': {
      tfr: '1.6–2.0',
      note: '独生子女一代集中承接高等教育扩张与城市化跃迁，早年家庭投入高度集中。',
      barWidth: '52%',
    },
    '2020s': {
      tfr: '1.0–1.2',
      note: '极低生育率与高度密集的养育期望相遇，“生”不再只是人口统计学数字，而关乎年轻人如何安放时间与自由。',
      barWidth: '28%',
    },
  };

  const currentMemo = SHENG_MEMOS[memoIdx];

  return (
    <div className="bg-[#FAF8F3] text-[#141413]">
      {/* Kinfolk-style Asymmetrical Editorial Opening */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-14 pb-20 border-b border-[#141413]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="font-editorial text-[14px] font-bold px-2.5 py-0.5 rounded-full bg-[#4E6B58]/10 text-[#4E6B58]">
                生活
              </span>
              <span className="font-mono-tab text-[11px] tracking-[0.2em] uppercase text-[#7A7872]">
                LIFE, CRAFT &amp; VITALITY
              </span>
            </div>
            <h1 className="font-editorial text-[26px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.28] tracking-[-0.02em] [text-wrap:balance]">
              在成为有用之材以前，<br />先像椿木一样生长。
            </h1>
            <p className="text-[15.5px] leading-[1.85] text-[#575652]">
              这一卷关乎一切“展开”：青年学者在早春的好奇心、练就安身立命的手艺与谋生探索，以及四季风物和具体日常里那些不求回报的热爱。
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-[13px] font-medium text-[#4E6B58]">
              <a
                href="https://sheng.sencium.org/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#4E6B58] text-[#FAF8F3] hover:opacity-90 transition-opacity"
              >
                阅读「生活」专栏文稿 ↗
              </a>
              <a href="#youth" className="underline underline-offset-4">青年与手艺</a>
              <a href="#early-life" className="underline underline-offset-4">生育与早年</a>
              <a href="#everyday" className="underline underline-offset-4">风物与日常</a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="aspect-[4/4.6] max-h-[600px] w-full rounded-2xl overflow-hidden shadow-lg"
            >
              <img
                src="/images/life-sheng.jpg"
                alt="早春新叶"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sub-channel 1: 青年与生长 — Interactive Memo Deck */}
      <section id="youth" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20 border-b border-[#141413]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#4E6B58]">
              青年与生长
            </div>
            <h2 className="font-editorial text-[30px] font-bold leading-snug">
              致早春的备忘录
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#575652]">
              翻阅给青年学者与探索者的几张卡片。不必时时刻刻用短期收益丈量自己。
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setMemoIdx((i) => (i - 1 + SHENG_MEMOS.length) % SHENG_MEMOS.length)}
                className="p-2.5 rounded-full border border-[#141413]/15 hover:bg-[#EFECE4] transition-colors cursor-pointer"
                aria-label="上一张备忘"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono-tab text-[13px] text-[#7A7872]">
                {memoIdx + 1} / {SHENG_MEMOS.length}
              </span>
              <button
                type="button"
                onClick={() => setMemoIdx((i) => (i + 1) % SHENG_MEMOS.length)}
                className="p-2.5 rounded-full border border-[#141413]/15 hover:bg-[#EFECE4] transition-colors cursor-pointer"
                aria-label="下一张备忘"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <motion.div
              key={currentMemo.num}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl bg-[#FFFFFF] border border-[#141413]/10 p-8 sm:p-12 shadow-sm space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tab text-[12px] tracking-[0.14em] uppercase text-[#4E6B58]">
                  {currentMemo.tag}
                </span>
                <span className="font-editorial text-[32px] text-[#4E6B58]/30 font-bold">
                  {currentMemo.num}
                </span>
              </div>
              <h3 className="font-editorial text-[24px] sm:text-[28px] font-bold leading-snug">
                {currentMemo.title}
              </h3>
              <p className="text-[16px] leading-[1.85] text-[#575652]">
                {currentMemo.body}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sub-channel 2: 生育与早年 — Interactive Cohort Vignette */}
      <section id="early-life" className="bg-[#EFECE3]/65 py-20 border-b border-[#141413]/10">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#4E6B58]">
                生育与早年
              </div>
              <h2 className="font-editorial text-[30px] font-bold">代际起点的变迁</h2>
              <p className="text-[15px] leading-[1.75] text-[#575652]">
                点击切换三代出生队列，观察东亚与当代社会在生育率、养育密度和早年人力资本投入上的结构变化。
              </p>
              <div className="flex gap-2 pt-2">
                {(['1970s', '1990s', '2020s'] as const).map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setActiveCohort(yr)}
                    className={`px-4 py-2 rounded-full font-mono-tab text-[13px] cursor-pointer transition-colors ${
                      activeCohort === yr
                        ? 'bg-[#4E6B58] text-white'
                        : 'bg-white text-[#575652] border border-[#141413]/12'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl p-8 border border-[#141413]/10 space-y-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[14px] text-[#7A7872]">总和生育率参考区间（TFR）</span>
                <span className="font-editorial text-[34px] font-bold text-[#4E6B58]">
                  {cohortData[activeCohort].tfr}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-[#EFECE3] overflow-hidden">
                <motion.div
                  animate={{ width: cohortData[activeCohort].barWidth }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="h-full rounded-full bg-[#4E6B58]"
                />
              </div>
              <p className="text-[15px] leading-[1.75] text-[#575652]">
                {cohortData[activeCohort].note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-channel 3: 风物与日常 — Editorial Essay Grid */}
      <section id="everyday" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20">
        <div className="max-w-xl mb-12 space-y-3">
          <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#4E6B58]">
            风物与日常
          </div>
          <h2 className="font-editorial text-[30px] font-bold">研究之外的人间草木</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <article className="space-y-3 pt-4 border-t border-[#141413]/15">
            <span className="font-mono-tab text-[12px] text-[#7A7872]">NOTE 植物志</span>
            <h3 className="font-editorial text-[20px] font-bold">校园里的臭椿与香椿</h3>
            <p className="text-[14px] leading-[1.75] text-[#575652]">
              北方院墙外最常见的是臭椿，木质疏松，木匠不爱用，却极耐贫瘠，一个夏天就能蹿起一人高。庄子拿它作比，原是替一切不合世俗尺度的旺盛生命力留一席之地。
            </p>
          </article>

          <article className="space-y-3 pt-4 border-t border-[#141413]/15">
            <span className="font-mono-tab text-[12px] text-[#7A7872]">NOTE 书桌</span>
            <h3 className="font-editorial text-[20px] font-bold">傍晚七点的散步</h3>
            <p className="text-[14px] leading-[1.75] text-[#575652]">
              很多卡了一整天的识别问题，并不是在屏幕前死磕出来的，而是在合上电脑出门走两公里、看菜摊收摊和晚霞落下去的时候，忽然松动了一点。
            </p>
          </article>

          <article className="space-y-3 pt-4 border-t border-[#141413]/15">
            <span className="font-mono-tab text-[12px] text-[#7A7872]">NOTE 阅读</span>
            <h3 className="font-editorial text-[20px] font-bold">汪曾祺的“生活是很好玩的”</h3>
            <p className="text-[14px] leading-[1.75] text-[#575652]">
              好的文字不一定要苦大仇深。能把一碟咸鸭蛋、一场雨、一位老先生的脾气写得清朗可亲，本身就是对生活最深的敬意。
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
