import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { WechatModal } from './components/WechatModal';
import { setPageMeta } from './utils/pageMeta';
import { ConstructionPage } from './pages/ConstructionPage';

const EssayDetailPage = lazy(() =>
  import('./pages/EssayDetailPage').then((m) => ({ default: m.EssayDetailPage })),
);

function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    setPageMeta(pathname);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const [wechatOpen, setWechatOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollManager />
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#0E1013] flex items-center justify-center font-mono-tab text-[13px] text-[#FAF9F5]/65">
            正在加载页面...
          </div>
        }
      >
        <Routes>
          <Route
            path="/"
            element={<ConstructionPage onOpenWechat={() => setWechatOpen(true)} />}
          />
          <Route path="/notes/:slug" element={<EssayDetailPage />} />
          <Route path="/blog/:slug" element={<EssayDetailPage />} />
          <Route
            path="*"
            element={<ConstructionPage onOpenWechat={() => setWechatOpen(true)} />}
          />
        </Routes>
      </Suspense>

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
