import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock, Copy } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { setPageMeta } from '../utils/pageMeta';
import { fetchArchiveArticle, type ArchiveArticle } from '../utils/archiveCache';

export function EssayDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<ArchiveArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchArchiveArticle(slug)
      .then((data) => {
        if (!cancelled) {
          setArticle(data);
          setPageMeta(window.location.pathname, data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : '文章加载失败');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="bg-[#FAF9F5] text-[#141413] min-h-screen">
      <div className="max-w-[820px] mx-auto px-6 sm:px-10 pt-10 pb-20">
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#141413]/10">
          <Link
            to="/notes"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#575652] hover:text-[#141413] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> 返回随笔目录
          </Link>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F0EFEA] hover:bg-[#E5E2D8] text-[12px] font-medium cursor-pointer transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#4E6B58]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? '已复制链接' : '复制文章链接'}</span>
          </button>
        </div>

        {loading && (
          <div className="py-24 text-center font-mono-tab text-[14px] text-[#7A7872]">
            正在加载正文...
          </div>
        )}

        {error && (
          <div className="py-24 text-center space-y-3">
            <div className="text-[16px] font-semibold text-[#C96442]">未找到该随笔</div>
            <div className="text-[13.5px] text-[#7A7872]">{error}</div>
          </div>
        )}

        {!loading && !error && article && (
          <article className="pt-10 space-y-8">
            <header className="space-y-4 pb-8 border-b border-[#141413]/10">
              <div className="flex flex-wrap items-center gap-3 text-[12px] font-mono-tab text-[#7A7872]">
                <span className="text-[#C96442] font-semibold">{article.category}</span>
                <span>· {article.date}</span>
                <span className="inline-flex items-center gap-1">
                  · <Clock className="w-3.5 h-3.5" /> 约 {article.readingMinutes} 分钟
                </span>
              </div>
              <h1 className="font-editorial text-[28px] sm:text-[36px] font-bold leading-[1.24] tracking-[-0.02em]">
                {article.title}
              </h1>
              {article.summary && (
                <p className="text-[15.5px] leading-[1.82] text-[#575652] bg-[#F0EFEA] rounded-2xl p-5 border border-[#141413]/8">
                  {article.summary}
                </p>
              )}
            </header>

            <div className="prose prose-stone max-w-none text-[16px] leading-[1.9] text-[#2A2927] [&_h2]:font-editorial [&_h2]:text-[22px] [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:font-editorial [&_h3]:text-[18px] [&_h3]:font-bold [&_h3]:mt-7 [&_h3]:mb-3 [&_blockquote]:border-l-2 [&_blockquote]:border-[#C96442] [&_blockquote]:pl-4 [&_blockquote]:py-1 [&_blockquote]:my-5 [&_blockquote]:text-[#575652] [&_blockquote]:bg-[#F0EFEA]/60 [&_blockquote]:rounded-r-xl [&_img]:rounded-2xl [&_img]:my-6 [&_img]:mx-auto [&_img]:max-h-[520px] [&_table]:w-full [&_table]:text-[14px] [&_th]:bg-[#F0EFEA] [&_th]:p-2.5 [&_td]:p-2.5 [&_td]:border-t [&_td]:border-[#141413]/10 [&_a]:text-[#C96442] [&_a]:underline [&_code]:font-mono-tab [&_code]:text-[13.5px] [&_code]:bg-[#F0EFEA] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_pre]:bg-[#141413] [&_pre]:text-[#FAF9F5] [&_pre]:p-4 [&_pre]:rounded-2xl [&_pre]:overflow-x-auto [&_pre_code]:bg-transparent [&_pre_code]:p-0">
              <Markdown
                remarkPlugins={[remarkGfm, remarkMath]}
                rehypePlugins={[rehypeKatex]}
                components={{
                  img: ({ node: _node, ...props }) => <img loading="lazy" decoding="async" {...props} />,
                }}
              >
                {article.content}
              </Markdown>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
export default EssayDetailPage;
