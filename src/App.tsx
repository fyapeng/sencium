import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { ArticleSheet } from './components/ArticleSheet';
import { WechatModal } from './components/WechatModal';
import { HomePage } from './pages/HomePage';
import type { ArticleEntry } from './data/senciumData';

const ShengPage = lazy(() => import('./pages/ShengPage').then((m) => ({ default: m.ShengPage })));
const LaoPage = lazy(() => import('./pages/LaoPage').then((m) => ({ default: m.LaoPage })));
const BingPage = lazy(() => import('./pages/BingPage').then((m) => ({ default: m.BingPage })));
const SiPage = lazy(() => import('./pages/SiPage').then((m) => ({ default: m.SiPage })));
const ResearchPage = lazy(() => import('./pages/ResearchPage').then((m) => ({ default: m.ResearchPage })));
const FrontierPage = lazy(() => import('./pages/FrontierPage').then((m) => ({ default: m.FrontierPage })));
const ReadingNotesPage = lazy(() => import('./pages/ReadingNotesPage').then((m) => ({ default: m.ReadingNotesPage })));
const EssayDetailPage = lazy(() => import('./pages/EssayDetailPage').then((m) => ({ default: m.EssayDetailPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [wechatOpen, setWechatOpen] = useState(false);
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
    <div className="min-h-screen flex flex-col">
      <ScrollManager />
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWechat={() => setWechatOpen(true)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            <Suspense
              fallback={
                <div className="py-24 text-center font-mono-tab text-[13px] text-[#7A7872]">
                  正在加载页面...
                </div>
              }
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage onOpenArticle={setActiveArticle} />} />
                <Route path="/sheng" element={<ShengPage />} />
                <Route path="/lao" element={<LaoPage />} />
                <Route path="/bing" element={<BingPage />} />
                <Route path="/si" element={<SiPage />} />
                <Route path="/research" element={<ResearchPage />} />
                <Route path="/frontier" element={<FrontierPage onOpenArticle={setActiveArticle} />} />
                <Route path="/notes" element={<ReadingNotesPage />} />
                <Route path="/notes/:slug" element={<EssayDetailPage />} />
                <Route path="/blog" element={<ReadingNotesPage />} />
                <Route path="/blog/:slug" element={<EssayDetailPage />} />
                <Route path="/about" element={<AboutPage onOpenWechat={() => setWechatOpen(true)} />} />
                <Route path="*" element={<HomePage onOpenArticle={setActiveArticle} />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onOpenWechat={() => setWechatOpen(true)} />

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenArticle={setActiveArticle}
      />
      <ArticleSheet entry={activeArticle} onClose={() => setActiveArticle(null)} />
      <WechatModal open={wechatOpen} onClose={() => setWechatOpen(false)} />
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
