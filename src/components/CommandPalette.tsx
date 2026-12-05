import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import {
  LEFT_NAV_GROUPS,
  NEWS_ENTRIES,
  RESEARCH_NAV_GROUP,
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
      ...LEFT_NAV_GROUPS.map((g) => ({
        id: 'nav-' + g.key,
        title: `${g.label} · ${g.items.map((i) => i.label).join(' / ')}`,
        subtitle: g.items[0].desc,
        badge: '栏目',
        to: '/' + g.key,
      })),
      ...RESEARCH_NAV_GROUP.items.map((item) => ({
        id: 'res-' + item.label,
        title: item.label,
        subtitle: item.desc,
        badge: '经济学研究',
        to: item.to,
      })),
      { id: 'nav-notes', title: '阅读札记 · 书评、书单与人文随笔', subtitle: '《医生是如何思考的》《默克诊疗手册》与阅读方法', badge: '栏目', to: '/notes' },
      { id: 'nav-inprogress', title: '正在做 · 近期研究与写作进度', subtitle: '申椿学堂、结构估计第三版与临床阅读笔记', badge: '关于', to: '/about#in-progress' },
      { id: 'nav-about', title: '关于申椿 · 理念与联络', subtitle: '椿、纵浪大化与 .org 公共介绍', badge: '栏目', to: '/about' },
    ];

    const articleRows: SearchRow[] = NEWS_ENTRIES.map((entry) => ({
      id: 'art-' + entry.id,
      title: entry.title,
      subtitle: entry.deck,
      badge: entry.catLabel,
      entry,
    }));

    const noteRows: SearchRow[] = archive.map(item => ({
      id: 'note-' + item.slug,
      title: item.title,
      subtitle: item.summary,
      badge: '随笔',
      to: '/notes/' + encodeURIComponent(item.slug),
    }));
    return [...channelRows, ...noteRows, ...articleRows];
  }, [archive]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 10);
    return allItems
      .filter(
        (row) =>
          row.title.toLowerCase().includes(q) ||
          row.subtitle.toLowerCase().includes(q) ||
          row.badge.toLowerCase().includes(q)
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
          className="fixed inset-0 z-50 bg-[#0B0F14]/55 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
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
                placeholder="搜索栏目、JMP 名校、健康经济学、结构估计或《形影神》..."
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
                  未找到匹配内容，试试搜索 “健康”、“Harvard”、“DID” 或 “死”。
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
