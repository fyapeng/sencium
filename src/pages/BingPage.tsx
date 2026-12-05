import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BING_DUAL_LENS, MERCK_NOTES } from '../data/senciumData';

export function BingPage() {
  const [topicIdx, setTopicIdx] = useState(0);
  const [lens, setLens] = useState<'human' | 'econ'>('human');
  const currentTopic = BING_DUAL_LENS[topicIdx];

  return (
    <div className="bg-[#F4F6F5] text-[#102024]">
      {/* Clinical Clarity + Human Tenderness Header */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-14 pb-20 border-b border-[#102024]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="font-editorial text-[14px] font-bold px-2.5 py-0.5 rounded-full bg-[#2B5962]/10 text-[#2B5962]">
                病痛
              </span>
              <span className="font-mono-tab text-[11px] tracking-[0.2em] uppercase text-[#536E74]">
                ILLNESS, MEDICINE &amp; HEALTH ECONOMICS
              </span>
            </div>
            <h1 className="font-editorial text-[26px] sm:text-[34px] lg:text-[36px] font-bold leading-[1.3] tracking-[-0.02em] [text-wrap:balance]">
              读懂人体与疾病机制，<br />也看见诊室里的制度与温度。
            </h1>
            <p className="text-[15.5px] leading-[1.85] text-[#455C62] max-w-2xl">
              围绕正在研读的《默克诊疗手册》（Merck Manual）与健康经济学研究，建立“临床医学常识 × 医疗制度经济学”的双语笔记（仅作知识学习与公共观察，不作临床诊疗建议）。
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-[13px] font-medium text-[#2B5962]">
              <a
                href="https://bing.sencium.org/manual"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2B5962] text-[#F4F6F5] hover:opacity-90 transition-opacity"
              >
                进入全身系统疾病查询 ↗
              </a>
              <a href="#healthcare-public" className="underline underline-offset-4">公共医疗双重视角</a>
              <a href="#medical-history" className="underline underline-offset-4">默克手册临床笔记</a>
              <a href="#mind-body" className="underline underline-offset-4">身心与自宽</a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/4.2] max-h-[560px] w-full rounded-2xl overflow-hidden border border-[#102024]/10">
              <img
                src="/images/life-bing.jpg"
                alt="玻璃器皿与清水折射"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sub-channel 1: Signature Interactive Dual-Lens Switcher */}
      <section id="healthcare-public" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20 border-b border-[#102024]/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#2B5962]">
              医院与公共医疗（双重视角实验台）
            </div>
            <h2 className="font-editorial text-[30px] sm:text-[36px] font-bold">
              同一个医疗议题的两种观看方式
            </h2>
          </div>

          {/* Lens Toggle */}
          <div className="inline-flex rounded-full p-1 bg-[#E5ECEB] border border-[#102024]/10 self-start">
            <button
              type="button"
              onClick={() => setLens('human')}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                lens === 'human' ? 'bg-[#102024] text-white' : 'text-[#455C62]'
              }`}
            >
              公共与人文视角
            </button>
            <button
              type="button"
              onClick={() => setLens('econ')}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                lens === 'econ' ? 'bg-[#2B5962] text-white' : 'text-[#455C62]'
              }`}
            >
              健康经济学视角
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Topic Selector */}
          <div className="lg:col-span-4 space-y-2">
            {BING_DUAL_LENS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopicIdx(idx)}
                className={`w-full text-left px-5 py-4 rounded-xl border transition-all cursor-pointer ${
                  topicIdx === idx
                    ? 'bg-white border-[#2B5962] shadow-sm font-semibold text-[#102024]'
                    : 'bg-transparent border-[#102024]/10 text-[#455C62] hover:bg-white/60'
                }`}
              >
                <div className="font-mono-tab text-[11px] opacity-65">TOPIC 0{idx + 1}</div>
                <div className="font-editorial text-[17px] mt-0.5">{t.label}</div>
              </button>
            ))}
          </div>

          {/* Lens Content Stage */}
          <div className="lg:col-span-8">
            <motion.div
              key={`${currentTopic.id}-${lens}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={`rounded-2xl p-8 sm:p-10 border space-y-5 transition-colors ${
                lens === 'human'
                  ? 'bg-white border-[#102024]/10 text-[#102024]'
                  : 'bg-[#0F2A30] border-[#0F2A30] text-[#EFF4F3]'
              }`}
            >
              <div className="font-mono-tab text-[12px] tracking-[0.14em] uppercase opacity-75">
                {lens === 'human' ? 'HUMAN & PUBLIC LENS · 人文观察' : 'HEALTH ECONOMICS LENS · 学术对照'}
              </div>
              <h3 className="font-editorial text-[26px] font-bold leading-snug">
                {lens === 'human' ? currentTopic.humanTitle : currentTopic.econTitle}
              </h3>
              <p
                className={`text-[16px] leading-[1.85] ${
                  lens === 'human' ? 'text-[#455C62]' : 'text-[#C8D8D6]'
                }`}
              >
                {lens === 'human' ? currentTopic.humanBody : currentTopic.econBody}
              </p>
              <div className="pt-3 border-t border-current/12 flex items-center justify-between text-[13px]">
                <button
                  type="button"
                  onClick={() => setLens(lens === 'human' ? 'econ' : 'human')}
                  className="underline underline-offset-4 cursor-pointer opacity-85 hover:opacity-100"
                >
                  切换至{lens === 'human' ? '健康经济学视角' : '公共与人文视角'} ⇄
                </button>
                <Link to={currentTopic.relatedUrl} className="font-medium hover:underline">
                  前往研究文献库 →
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sub-channel 2: 《默克诊疗手册》临床笔记 × 医学史 */}
      <section id="medical-history" className="bg-[#E9EFEF] py-20 border-b border-[#102024]/10">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#2B5962]">
                MERCK MANUAL STUDY NOTES
              </div>
              <h2 className="font-editorial text-[30px] sm:text-[36px] font-bold">
                《默克诊疗手册》研读笔记：临床路径 × 经济学对照
              </h2>
            </div>
            <span className="text-[12px] text-[#536E74]">注：仅作个人医学常识研读记录，不构成任何诊疗建议</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {MERCK_NOTES.map((n) => (
              <article key={n.title} className="rounded-2xl bg-white p-7 border border-[#102024]/10 space-y-4">
                <div className="font-mono-tab text-[11px] tracking-[0.14em] text-[#2B5962] font-semibold">
                  {n.system}
                </div>
                <h3 className="font-editorial text-[20px] font-bold leading-snug">{n.title}</h3>
                <p className="text-[14px] leading-[1.75] text-[#455C62]">{n.clinical}</p>
                <div className="pt-3 border-t border-[#102024]/10 text-[13px] leading-[1.7] text-[#102024]">
                  {n.econ}
                </div>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
            {[
              { yr: '1928–1945', name: '青霉素与抗生素', desc: '细菌感染不再等于绝症，平均预期寿命迎来历史上最陡峭的抬升。' },
              { yr: '1974–1982', name: 'RAND 健康保险实验', desc: '首次用大样本随机对照实验证实：医疗需求不仅关乎生理，也深刻响应价格与共付激励。' },
              { yr: '2020–2023', name: 'mRNA 与结构生物学', desc: '疫苗与精准靶向药物把生物医学推向可编程时代，研发成本与专利制度被重新追问。' },
              { yr: '2024–2026', name: 'GLP-1 与临床大模型', desc: '代谢干预与 AI 辅助决策同时改写慢病管理边界与医疗过失责任分配。' },
            ].map((m) => (
              <div key={m.yr} className="rounded-2xl bg-white/75 p-6 border border-[#102024]/10 space-y-2">
                <div className="font-mono-tab text-[12px] text-[#2B5962] font-semibold">{m.yr}</div>
                <h4 className="font-editorial text-[17px] font-bold">{m.name}</h4>
                <p className="text-[13px] leading-[1.7] text-[#455C62]">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-channel 3: 身心与自宽 */}
      <section id="mind-body" className="max-w-[1280px] mx-auto px-6 sm:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-3">
            <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#2B5962]">
              身心与自宽
            </div>
            <h2 className="font-editorial text-[30px] font-bold">蒙田、桑塔格与内在的病灶</h2>
            <p className="text-[15px] leading-[1.8] text-[#455C62]">
              不仅看护身体，也照料现代人隐秘的疲惫、焦虑与自我怀疑。
            </p>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <div className="p-7 rounded-2xl bg-white border border-[#102024]/10 space-y-2">
              <h3 className="font-editorial text-[20px] font-bold">苏珊·桑塔格《疾病的隐喻》</h3>
              <p className="text-[15px] leading-[1.8] text-[#455C62]">
                疾病就是疾病，它不是对性格软弱的惩罚，也不是浪漫化的情绪标签。把道德评判从身体和心理不适中剥离出去，人才能真正开始配合治疗与休养。
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-[#102024]/10 space-y-2">
              <h3 className="font-editorial text-[20px] font-bold">蒙田《论经验》：与自己的身体和解</h3>
              <p className="text-[15px] leading-[1.8] text-[#575652]">
                晚年身患肾结石的蒙田写道，痛楚让人更清醒地感受到无痛时光的甜美。在科研高压与力求完美造成的精神内耗面前，承认自己会累、会生病，反而是恢复秩序的起点。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
