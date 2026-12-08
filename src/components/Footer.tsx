import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { SenciumMark } from './SenciumMark';

interface FooterProps {
  onOpenWechat: () => void;
  onOpenFeedback: () => void;
}

function ExternalLinkItem({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 text-[#515154] hover:text-[#1D1D1F] transition-colors duration-150"
    >
      <span>{label}</span>
      <ArrowUpRight className="w-3.5 h-3.5 opacity-45" aria-hidden="true" />
    </a>
  );
}

export function Footer({ onOpenWechat, onOpenFeedback }: FooterProps) {
  return (
    <footer className="bg-[#F5F5F7] text-[#1D1D1F] border-t border-black/[0.06]">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-black/[0.08]">
          {/* Brand & Manifesto */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5 no-underline text-[#1D1D1F]">
              <SenciumMark className="h-7 w-7 text-[#1D1D1F]" />
              <div>
                <div className="font-editorial text-[20px] font-bold tracking-[-0.02em]">
                  {SITE_CONFIG.brandZh}
                </div>
                <div className="font-display-en text-[14px] italic text-[#6E6E73]">
                  Sencium
                </div>
              </div>
            </Link>

            <p className="font-editorial text-[15px] leading-[1.82] text-[#515154] max-w-sm">
              自由生长，认真求知，热爱生活。
              <br />
              「纵浪大化中，不喜亦不惧。应尽便须尽，无复独多虑。」
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenWechat}
                className="press-scale inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#1D1D1F] text-[12.5px] font-medium shadow-xs hover:bg-[#EBEBF0] transition-colors cursor-pointer"
              >
                微信公众号：{SITE_CONFIG.wechatId}
              </button>
              <button
                type="button"
                onClick={onOpenFeedback}
                className="press-scale inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/[0.12] hover:bg-black/[0.04] text-[12.5px] text-[#515154] hover:text-[#1D1D1F] transition-colors cursor-pointer"
              >
                联系与反馈
              </button>
            </div>
          </div>

          {/* Column 1: Life Quarterly */}
          <div className="lg:col-span-2 space-y-3.5 text-[13.5px]">
            <div className="text-[12px] font-semibold text-[#1D1D1F]">
              生活季刊
            </div>
            <ul className="space-y-2.5 text-[#515154]">
              <li>
                <Link to={SITE_CONFIG.urls.lifeHub} className="hover:text-[#1D1D1F] transition-colors">
                  季刊概览
                </Link>
              </li>
              <li>
                <ExternalLinkItem href={SITE_CONFIG.urls.life} label="当期封面" />
              </li>
              <li>
                <ExternalLinkItem href={`${SITE_CONFIG.urls.life}issues`} label="往期目录" />
              </li>
              <li>
                <ExternalLinkItem href={`${SITE_CONFIG.urls.life}sections/cover`} label="封面故事" />
              </li>
              <li>
                <ExternalLinkItem href={`${SITE_CONFIG.urls.life}sections/society`} label="社会" />
              </li>
              <li>
                <ExternalLinkItem href={`${SITE_CONFIG.urls.life}sections/economy`} label="经济" />
              </li>
              <li>
                <ExternalLinkItem href={`${SITE_CONFIG.urls.life}rss.xml`} label="季刊 RSS" />
              </li>
            </ul>
          </div>

          {/* Column 2: Projects */}
          <div className="lg:col-span-2 space-y-3.5 text-[13.5px]">
            <div className="text-[12px] font-semibold text-[#1D1D1F]">
              项目
            </div>
            <ul className="space-y-2.5 text-[#515154]">
              <li>
                <Link to={SITE_CONFIG.urls.projectsHub} className="hover:text-[#1D1D1F] transition-colors">
                  全部项目
                </Link>
              </li>
              <li>
                <ExternalLinkItem href={SITE_CONFIG.urls.med} label="诊疗手册" />
              </li>
              <li>
                <ExternalLinkItem href={SITE_CONFIG.urls.liuren} label="小六壬" />
              </li>
              <li>
                <ExternalLinkItem href={SITE_CONFIG.urls.liuyao} label="六爻排盘" />
              </li>
              <li>
                <ExternalLinkItem href={SITE_CONFIG.urls.cuelab} label="台球物理实验室" />
              </li>
            </ul>
          </div>

          {/* Column 3: SenEcon */}
          <div className="lg:col-span-2 space-y-3.5 text-[13.5px]">
            <div className="text-[12px] font-semibold text-[#1D1D1F]">
              经济学研究
            </div>
            <ul className="space-y-2.5 text-[#515154]">
              <li>
                <Link to={SITE_CONFIG.urls.econHub} className="hover:text-[#1D1D1F] transition-colors">
                  概览
                </Link>
              </li>
              <li>
                <ExternalLinkItem href={SITE_CONFIG.urls.ocw} label="申椿学堂" />
              </li>
              <li>
                <ExternalLinkItem href={SITE_CONFIG.urls.healthecon} label="健康经济学观察" />
              </li>
              <li>
                <ExternalLinkItem href={SITE_CONFIG.urls.methods} label="实证研究方法" />
              </li>
              <li>
                <ExternalLinkItem href={SITE_CONFIG.urls.ume} label="理解现代经济学" />
              </li>
              <li>
                <Link to="/frontier" className="hover:text-[#1D1D1F] transition-colors">
                  经济学前沿
                </Link>
              </li>
              <li>
                <ExternalLinkItem href={SITE_CONFIG.urls.senlab} label="SenLab 文献库" />
              </li>
              <li>
                <ExternalLinkItem href={SITE_CONFIG.urls.nber} label="NBER 每周论文" />
              </li>
              <li>
                <ExternalLinkItem href={SITE_CONFIG.urls.top5papers} label="五大刊最新论文" />
              </li>
            </ul>
          </div>

          {/* Column 4: Blogs & About */}
          <div className="lg:col-span-2 space-y-3.5 text-[13.5px]">
            <div className="text-[12px] font-semibold text-[#1D1D1F]">
              随笔与关于
            </div>
            <ul className="space-y-2.5 text-[#515154]">
              <li>
                <Link to="/blogs" className="hover:text-[#1D1D1F] transition-colors">
                  全部随笔
                </Link>
              </li>
              <li>
                <Link
                  to={`/blogs/${SITE_CONFIG.currentIssue.slug}`}
                  className="hover:text-[#1D1D1F] transition-colors"
                >
                  如此健康三十年
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#1D1D1F] transition-colors">
                  关于申椿
                </Link>
              </li>
              <li>
                <Link to="/about#in-progress" className="hover:text-[#1D1D1F] transition-colors">
                  近期工作
                </Link>
              </li>
              <li>
                <a
                  href="/rss.xml"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1D1D1F] transition-colors"
                >
                  <span>随笔 RSS</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-45" aria-hidden="true" />
                </a>
              </li>
              {SITE_CONFIG.contactEmail && (
                <li className="pt-1 text-[12.5px]">
                  <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-mono-tab hover:text-[#1D1D1F] transition-colors">
                    {SITE_CONFIG.contactEmail}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#6E6E73]">
          <span>© 2026 申椿 Sencium</span>
          <span className="font-mono-tab">sencium.org</span>
        </div>
      </div>
    </footer>
  );
}
