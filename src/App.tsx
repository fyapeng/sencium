import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { ArticleSheet } from './components/ArticleSheet';
import { WechatModal } from './components/WechatModal';
import { FeedbackModal } from './components/FeedbackModal';
import { setPageMeta } from './utils/pageMeta';
import { HomePage } from './pages/HomePage';
import type { ArticleEntry } from './data/senciumData';

const SenLifePage = lazy(() =>
  import('./pages/SenLifePage').then((m) => ({ default: m.SenLifePage })),
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
);
const ResearchPage = lazy(() =>
  import('./pages/ResearchPage').then((m) => ({ default: m.ResearchPage })),
);
const FrontierPage = lazy(() =>
  import('./pages/FrontierPage').then((m) => ({ default: m.FrontierPage })),
);
const ReadingNotesPage = lazy(() =>
  import('./pages/ReadingNotesPage').then((m) => ({ default: m.ReadingNotesPage })),
);
const EssayDetailPage = lazy(() =>
  import('./pages/EssayDetailPage').then((m) => ({ default: m.EssayDetailPage })),
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ProgressSection = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.ProgressSection })),
);

const LEGACY_HALL_ISSUES: Record<string, string> = {
  sheng: '2026-spring',
  bing: '2026-summer',
  lao: '2026-autumn',
  si: '2026-winter',
};

function HallRedirect({ hall }: { hall: string }) {
  const { hash, search } = useLocation();
  const link = useRef<HTMLAnchorElement>(null);
  const issueId = LEGACY_HALL_ISSUES[hall] || '2026-winter';
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (link.current) window.location.replace(link.current.href);
    });
    return () => cancelAnimationFrame(frame);
  }, [issueId, hash, search]);
  return (
    <div className="py-24 text-center">
      <a
        ref={link}
        href={`https://life.sencium.org/issues/${issueId}${search}${hash}`}
        className="text-[14px] text-[#1F4E5F] underline underline-offset-4"
      >
        正在前往《申椿生活季刊》
      </a>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="bg-white text-[#1D1D1F] py-32 px-6 text-center space-y-5">
      <h1 className="font-editorial text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] [text-wrap:balance]">
        页面未找到
      </h1>
      <p className="text-[15.5px] text-[#515154] max-w-md mx-auto leading-[1.75]">
        该链接可能已变更，你可以返回申椿首页或浏览全部随笔。
      </p>
      <div className="pt-3 flex items-center justify-center gap-3.5">
        <Link
          to="/"
          className="press-scale inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-[13.5px] font-medium hover:bg-[#333336] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> 返回申椿首页
        </Link>
        <Link
          to="/blogs"
          className="press-scale px-5 py-2.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-[13.5px] font-medium hover:bg-[#E8E8ED] transition-colors"
        >
          浏览随笔文库
        </Link>
      </div>
    </div>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setPageMeta(pathname);
  }, [pathname]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const scrollToAnchor = () => {
      const el = document.getElementById(hash.slice(1));
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return Boolean(el);
    };
    if (scrollToAnchor()) return;
    const observer = new MutationObserver(() => {
      if (scrollToAnchor()) observer.disconnect();
    });
    const mainEl = document.querySelector('main');
    if (mainEl) observer.observe(mainEl, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [wechatOpen, setWechatOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<ArticleEntry | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D1D1F]">
      <ScrollManager />
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWechat={() => setWechatOpen(true)}
        onOpenFeedback={() => setFeedbackOpen(true)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          >
            <Suspense
              fallback={
                <div className="py-24 text-center text-[13.5px] text-[#6E6E73]">
                  正在加载页面…
                </div>
              }
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage onOpenFeedback={() => setFeedbackOpen(true)} />} />
                <Route path="/life" element={<SenLifePage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/sheng" element={<HallRedirect hall="sheng" />} />
                <Route path="/lao" element={<HallRedirect hall="lao" />} />
                <Route path="/bing" element={<HallRedirect hall="bing" />} />
                <Route path="/si" element={<HallRedirect hall="si" />} />
                <Route path="/econ" element={<ResearchPage />} />
                <Route path="/research" element={<ResearchPage />} />
                <Route path="/frontier" element={<FrontierPage onOpenArticle={setActiveArticle} />} />
                <Route path="/blogs" element={<ReadingNotesPage />} />
                <Route path="/blogs/:slug" element={<EssayDetailPage />} />
                <Route path="/notes" element={<ReadingNotesPage />} />
                <Route path="/notes/:slug" element={<EssayDetailPage />} />
                <Route path="/blog" element={<ReadingNotesPage />} />
                <Route path="/blog/:slug" element={<EssayDetailPage />} />
                <Route path="/progress" element={<ProgressSection standalone />} />
                <Route
                  path="/about"
                  element={
                    <AboutPage
                      onOpenWechat={() => setWechatOpen(true)}
                      onOpenFeedback={() => setFeedbackOpen(true)}
                    />
                  }
                />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        onOpenWechat={() => setWechatOpen(true)}
        onOpenFeedback={() => setFeedbackOpen(true)}
      />

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenArticle={setActiveArticle}
      />
      <ArticleSheet
        entry={activeArticle}
        onClose={() => setActiveArticle(null)}
        onOpenWechat={() => setWechatOpen(true)}
      />
      <WechatModal open={wechatOpen} onClose={() => setWechatOpen(false)} />
      <FeedbackModal
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        onOpenWechat={() => setWechatOpen(true)}
      />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
