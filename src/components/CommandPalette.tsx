import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import {
  JMP_ENTRIES,
  SENECON_PRODUCTS,
  SENLIFE_PRODUCTS,
  type ArticleEntry,
} from '../data/senciumData';
import { fetchArchiveIndex, type ArchiveIndexItem } from '../utils/archiveCache';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenArticle: (entry: ArticleEntry) => void;
}

interface SearchRow {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  to?: string;
  externalUrl?: string;
  entry?: ArticleEntry;
}

export function CommandPalette({ open, onClose, onOpenArticle }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const navigate = useNavigate();

  const [archive, setArchive] = useState<ArchiveIndexItem[]>([]);
  useEffect(() => {
    if (open) fetchArchiveIndex().then(setArchive).catch(() => {});
  }, [open]);

  const allItems = useMemo<SearchRow[]>(() => {
    const channelRows: SearchRow[] = [
      ...SENLIFE_PRODUCTS.map((p) => ({
        id: 'life-' + p.name,
        title: p.name,
        subtitle: p.desc,
        badge: '岁年春秋',
        ...(p.external ? { externalUrl: p.href } : { to: p.href }),
      })),
      ...SENECON_PRODUCTS.map((p) => ({
        id: 'econ-' + p.name,
        title: p.name,
        subtitle: p.desc,
        badge: '经济学研究',
        ...(p.external ? { externalUrl: p.href } : { to: p.href }),
      })),
      {
        id: 'nav-blogs',
        title: '随笔 Blogs · 全部文章与专题合集',
        subtitle: '如此健康三十年、论文精读、理解现代经济学、实证研究方法与书影随想',
        badge: '随笔',
        to: '/blogs',
      },
      {
        id: 'nav-about',
        title: '关于申椿',
        subtitle: '理念与缘起、近期工作、产品索引与联络方式',
        badge: '关于',
        to: '/about',
      },
    ];

    const noteRows: SearchRow[] = archive.map((item) => ({
      id: 'blog-' + item.slug,
      title: item.title,
      subtitle: item.summary,
      badge: item.category || '随笔',
      to: '/blogs/' + encodeURIComponent(item.slug),
    }));

    const jmpRows: SearchRow[] = JMP_ENTRIES.map((entry) => ({
      id: 'jmp-' + entry.id,
      title: entry.title,
      subtitle: entry.deck,
      badge: entry.catLabel,
      entry,
    }));

    return [...channelRows, ...noteRows, ...jmpRows];
  }, [archive]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 10);
    return allItems
      .filter(
        (row) =>
          row.title.toLowerCase().includes(q) ||
          row.subtitle.toLowerCase().includes(q) ||
          row.badge.toLowerCase().includes(q),
      )
      .slice(0, 10);
  }, [allItems, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const handleSelect = (row: SearchRow) => {
    onClose();
    if (row.entry) {
      onOpenArticle(row.entry);
    } else if (row.externalUrl) {
      window.open(row.externalUrl, '_blank', 'noopener,noreferrer');
    } else if (row.to) {
      navigate(row.to);
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown' && filtered.length > 0) {
        e.preventDefault();
        setSelectedIdx((i) => (i + 1) % filtered.length);
      } else if (e.key === 'ArrowUp' && filtered.length > 0) {
        e.preventDefault();
        setSelectedIdx((i) => (i - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        handleSelect(filtered[selectedIdx]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0B0F14]/50 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="全局内容搜索"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[#FAF9F5] text-[#141413] border border-[#141413]/15 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#141413]/10">
              <Search className="w-4 h-4 text-[#7A7872] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索岁年春秋、申椿学堂、诊疗手册、DID、科斯或随笔标题..."
                className="w-full bg-transparent text-[15px] text-[#141413] placeholder-[#7A7872] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 text-[#7A7872] hover:text-[#141413] cursor-pointer"
                aria-label="关闭搜索"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#141413]/[0.06]">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-[14px] text-[#7A7872]">
                  未找到匹配内容，试试搜索 “健康”、“学堂”、“默克”、“DID” 或 “科斯”。
                </div>
              ) : (
                filtered.map((row, idx) => (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => handleSelect(row)}
                    className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                      idx === selectedIdx ? 'bg-[#EFECE4]' : 'hover:bg-[#F4F2EC]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[14px] font-medium text-[#141413] truncate">
                        {row.title}
                      </div>
                      <div className="text-[12px] text-[#7A7872] truncate mt-0.5">
                        {row.subtitle}
                      </div>
                    </div>
                    <span className="font-mono-tab text-[11px] px-2 py-0.5 rounded bg-[#141413]/[0.06] text-[#575652] shrink-0">
                      {row.badge}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
