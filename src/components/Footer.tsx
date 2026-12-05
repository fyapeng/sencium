import { Link } from 'react-router-dom';
import { SenciumMark } from './SenciumMark';

interface FooterProps {
  onOpenWechat: () => void;
}

export function Footer({ onOpenWechat }: FooterProps) {
  return (
    <footer className="bg-[#0B0F14] text-[#EDECE7] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <SenciumMark className="h-8 w-8 text-[#EDECE7]" />
              <div>
                <div className="font-editorial text-[22px] font-bold tracking-tight">申椿</div>
                <div className="font-display-en text-[12px] tracking-[0.22em] uppercase text-[#9E9B93]">
                  SENCIUM.ORG
                </div>
              </div>
            </div>
            <p className="font-editorial text-[16px] leading-[1.8] text-[#B8B4AA] max-w-md">
              「椿，一种生长迅速而无用的树木。」
              <br />
              「纵浪大化中，不喜亦不惧。应尽便须尽，无复独多虑。」
            </p>
            <button
              type="button"
              onClick={onOpenWechat}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-[13px] text-[#EDECE7] hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              微信公众号：sencium（查看名片与二维码）
            </button>
          </div>

          <div className="lg:col-span-2 space-y-3 text-[14px]">
            <div className="font-mono-tab text-[12px] uppercase tracking-[0.14em] text-[#7A7872]">
              生命四题
            </div>
            <ul className="space-y-2.5 text-[#B8B4AA]">
              <li><Link to="https://sheng.sencium.org/" className="hover:text-[#EDECE7] transition-colors"><span className="font-medium text-[#EDECE7]">生活</span> · 如椿生长</Link></li>
              <li><Link to="https://lao.sencium.org/" className="hover:text-[#EDECE7] transition-colors"><span className="font-medium text-[#EDECE7]">衰老</span> · 长寿与新知</Link></li>
              <li><Link to="https://bing.sencium.org/" className="hover:text-[#EDECE7] transition-colors"><span className="font-medium text-[#EDECE7]">病痛</span> · 疾病与照护</Link></li>
              <li><Link to="https://si.sencium.org/" className="hover:text-[#EDECE7] transition-colors"><span className="font-medium text-[#EDECE7]">死亡</span> · 纵浪大化</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3 text-[14px]">
            <div className="font-mono-tab text-[12px] uppercase tracking-[0.14em] text-[#7A7872]">
              经济学研究
            </div>
            <ul className="space-y-2.5 text-[#B8B4AA]">
              <li><Link to="/research#ume" className="hover:text-[#EDECE7] transition-colors">理解现代经济学</Link></li>
              <li><Link to="/research#healthecon" className="hover:text-[#EDECE7] transition-colors">健康经济学 · 如此健康三十年</Link></li>
              <li><Link to="/research#empirical" className="hover:text-[#EDECE7] transition-colors">实证研究方法</Link></li>
              <li>
                <a href="https://senecon.sencium.org/" target="_blank" rel="noreferrer" className="hover:text-[#EDECE7] transition-colors">
                  申椿学堂 ↗
                </a>
              </li>
              <li>
                <a href="https://nber.sencium.org/" target="_blank" rel="noreferrer" className="hover:text-[#EDECE7] transition-colors">
                  NBER 最新论文 ↗
                </a>
              </li>
              <li>
                <a href="https://top5papers.sencium.org/" target="_blank" rel="noreferrer" className="hover:text-[#EDECE7] transition-colors">
                  Top5 最新论文 ↗
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3 text-[14px]">
            <div className="font-mono-tab text-[12px] uppercase tracking-[0.14em] text-[#7A7872]">
              机构与生态
            </div>
            <ul className="space-y-2.5 text-[#B8B4AA]">
              <li><Link to="/notes" className="hover:text-[#EDECE7] transition-colors">阅读札记</Link></li>
              <li><Link to="/progress" className="hover:text-[#EDECE7] transition-colors">正在做</Link></li>
              <li><Link to="/about" className="hover:text-[#EDECE7] transition-colors">关于申椿</Link></li>
              <li>
                <a href="https://senlab.sencium.org/" target="_blank" rel="noreferrer" className="hover:text-[#EDECE7] transition-colors">
                  SenLab 文献库 ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#7A7872]">
          <span>© 2026 申椿 Sencium · Independent Research &amp; Cultural Collective</span>
          <span className="font-mono-tab">SENCIUM.ORG</span>
        </div>
      </div>
    </footer>
  );
}
