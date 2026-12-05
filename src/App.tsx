import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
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

function HallRedirect({ hall }: { hall: string }) {
  const { hash, search } = useLocation();
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (link.current) window.location.replace(link.current.href);
    });
    return () => cancelAnimationFrame(frame);
  }, [hall, hash, search]);
  return (
    <div className="py-24 text-center">
      <a ref={link} href={'https://' + hall + '.sencium.org/' + search + hash} className="text-[14px] text-[#C96442] underline">
        正在前往专栏页面 →
      </a>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="bg-[#FAF9F5] text-[#141413] py-28 px-6 text-center space-y-5">
      <div className="font-mono-tab text-[12px] tracking-[0.2em] uppercase text-[#C96442]">
        404 · PAGE NOT FOUND
      </div>
      <h1 className="font-editorial text-[32px] sm:text-[40px] font-bold">
        未找到该页面
      </h1>
      <p className="text-[15px] text-[#575652] max-w-md mx-auto leading-relaxed">
        你访问的链接可能已随申椿 2.0 架构升级迁移至新的栏目或随笔目录。
      </p>
      <div className="pt-2 flex items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#141413] text-[#FAF9F5] text-[13.5px] font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> 返回申椿首页
        </Link>
        <Link
          to="/blogs"
          className="px-5 py-2.5 rounded-full border border-[#141413]/20 text-[13.5px] font-medium hover:bg-black/5"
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
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#141413]">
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
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <Suspense
              fallback={
                <div className="py-24 text-center font-mono-tab text-[13px] text-[#7A7872]">
                  正在加载页面...
                </div>
              }
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage onOpenFeedback={() => setFeedbackOpen(true)} />} />
                <Route path="/life" element={<SenLifePage />} />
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
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
