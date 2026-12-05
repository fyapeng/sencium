import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { SenciumMark } from './SenciumMark';

interface FooterProps {
  onOpenWechat: () => void;
  onOpenFeedback: () => void;
}

export function Footer({ onOpenWechat, onOpenFeedback }: FooterProps) {
  return (
    <footer className="bg-[#0B0F14] text-[#EDECE7] border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand & Manifesto */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 no-underline text-[#EDECE7]">
              <SenciumMark className="h-8 w-8 text-[#EDECE7]" />
              <div>
                <div className="font-editorial text-[22px] font-bold tracking-tight">
                  {SITE_CONFIG.brandZh}
                </div>
                <div className="font-display-en text-[12px] tracking-[0.22em] uppercase text-[#9E9B93]">
                  SENCIUM.ORG
                </div>
              </div>
            </Link>

            <p className="font-editorial text-[15.5px] leading-[1.82] text-[#B8B4AA] max-w-sm">
              「椿，一种生长迅速而无用的树木。」
              <br />
              「纵浪大化中，不喜亦不惧。应尽便须尽，无复独多虑。」
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenWechat}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-[12.5px] text-[#EDECE7] transition-colors cursor-pointer"
              >
                微信公众号：{SITE_CONFIG.wechatId}
              </button>
              <button
                type="button"
                onClick={onOpenFeedback}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:bg-white/[0.06] text-[12.5px] text-[#B8B4AA] hover:text-[#EDECE7] transition-colors cursor-pointer"
              >
                联系与反馈
              </button>
            </div>
          </div>

          {/* Column 1: SenLife */}
          <div className="lg:col-span-3 space-y-3.5 text-[14px]">
            <div className="text-[12px] font-medium text-[#C96442]">
              岁年春秋
            </div>
            <ul className="space-y-2.5 text-[#B8B4AA]">
              <li>
                <Link to={SITE_CONFIG.urls.lifeHub} className="hover:text-[#EDECE7] transition-colors">
                  概览
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.urls.med}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EDECE7] transition-colors"
                >
                  诊疗手册 ↗
                </a>
              </li>
              <li>
                <Link to="/life#seasons" className="hover:text-[#EDECE7] transition-colors">
                  四季读本
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.urls.liuyao}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EDECE7] transition-colors"
                >
                  六爻排盘 ↗
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.urls.xliuren}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EDECE7] transition-colors"
                >
                  小六壬详断 ↗
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.urls.liuren}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EDECE7] transition-colors"
                >
                  小六壬速查 ↗
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.urls.cuelab}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EDECE7] transition-colors"
                >
                  台球物理实验室 ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: SenEcon */}
          <div className="lg:col-span-3 space-y-3.5 text-[14px]">
            <div className="text-[12px] font-medium text-[#C96442]">
              经济学研究
            </div>
            <ul className="space-y-2.5 text-[#B8B4AA]">
              <li>
                <Link to={SITE_CONFIG.urls.econHub} className="hover:text-[#EDECE7] transition-colors">
                  概览
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.urls.ocw}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EDECE7] transition-colors"
                >
                  申椿学堂 ↗
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.urls.healthecon}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EDECE7] transition-colors"
                >
                  健康经济学观察 ↗
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.urls.methods}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EDECE7] transition-colors"
                >
                  实证研究方法 ↗
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.urls.ume}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EDECE7] transition-colors"
                >
                  理解现代经济学 ↗
                </a>
              </li>
              <li>
                <Link to="/frontier" className="hover:text-[#EDECE7] transition-colors">
                  经济学前沿
                </Link>
              </li>
              <li className="pt-0.5 text-[13px] space-x-2">
                <a href={SITE_CONFIG.urls.senlab} target="_blank" rel="noreferrer" className="hover:text-[#EDECE7]">
                  SenLab ↗
                </a>
                <span>·</span>
                <a href={SITE_CONFIG.urls.nber} target="_blank" rel="noreferrer" className="hover:text-[#EDECE7]">
                  NBER ↗
                </a>
                <span>·</span>
                <a href={SITE_CONFIG.urls.top5papers} target="_blank" rel="noreferrer" className="hover:text-[#EDECE7]">
                  Top 5 ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Blogs & Institution */}
          <div className="lg:col-span-2 space-y-3.5 text-[14px]">
            <div className="text-[12px] font-medium text-[#7A7872]">
              随笔与关于
            </div>
            <ul className="space-y-2.5 text-[#B8B4AA]">
              <li>
                <Link to="/blogs" className="hover:text-[#EDECE7] transition-colors">
                  全部随笔
                </Link>
              </li>
              <li>
                <Link
                  to={`/blogs/${SITE_CONFIG.currentIssue.slug}`}
                  className="hover:text-[#EDECE7] transition-colors"
                >
                  冬季选篇：如此健康三十年
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#EDECE7] transition-colors">
                  关于申椿
                </Link>
              </li>
              <li>
                <Link to="/about#in-progress" className="hover:text-[#EDECE7] transition-colors">
                  近期工作
                </Link>
              </li>
              <li>
                <a href="/rss.xml" className="hover:text-[#EDECE7] transition-colors font-mono-tab text-[13px]">
                  RSS 订阅
                </a>
              </li>
              {SITE_CONFIG.contactEmail && (
                <li className="pt-1 text-[12.5px]">
                  <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-mono-tab hover:text-[#EDECE7]">
                    {SITE_CONFIG.contactEmail}
                  </a>
                </li>
              )}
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
