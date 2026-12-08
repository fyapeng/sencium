import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import {
  JMP_ENTRIES,
  LIFE_RECENT_ISSUES,
  PROJECT_PRODUCTS,
  SENECON_PRODUCTS,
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
      ...LIFE_RECENT_ISSUES.map((iss) => ({
        id: 'issue-' + iss.id,
        title: `《申椿生活季刊》${iss.issueNumber}：${iss.title}`,
        subtitle: iss.subtitle,
        badge: '生活季刊',
        externalUrl: iss.href,
      })),
      ...PROJECT_PRODUCTS.map((p) => ({
        id: 'project-' + p.name,
        title: p.name,
        subtitle: p.desc,
        badge: '项目',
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
        title: '随笔合集与深度长文',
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

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/35 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4 overscroll-contain"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="全局内容搜索"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl bg-white/95 backdrop-blur-2xl text-[#1D1D1F] shadow-[0_24px_64px_rgba(0,0,0,0.18)] ring-1 ring-black/[0.06] overflow-hidden"
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-black/[0.07]">
          <Search className="w-4 h-4 text-[#6E6E73] shrink-0" aria-hidden="true" />
          <input
            autoFocus
            type="text"
            aria-label="搜索全站内容"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索申椿生活季刊、申椿学堂、诊疗手册、小六壬或随笔标题…"
            className="w-full bg-transparent text-[15px] text-[#1D1D1F] placeholder-[#6E6E73] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors cursor-pointer"
            aria-label="关闭搜索"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto overscroll-contain divide-y divide-black/[0.05]">
          {filtered.length === 0 ? (
            <div className="py-12 px-6 text-center space-y-3">
              <p className="text-[14px] text-[#6E6E73]">
                未找到匹配内容，试试搜索“健康”“学堂”“诊疗”“DID”或“科斯”。
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="press-scale inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-[12.5px] font-medium hover:bg-[#EBEBF0] transition-colors cursor-pointer"
              >
                清空搜索词
              </button>
            </div>
          ) : (
            filtered.map((row, idx) => (
              <button
                key={row.id}
                type="button"
                onClick={() => handleSelect(row)}
                className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                  idx === selectedIdx ? 'bg-[#F5F5F7]' : 'hover:bg-[#F5F5F7]/70'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[14px] font-medium text-[#1D1D1F] truncate">
                    {row.title}
                  </div>
                  <div className="text-[12.5px] text-[#6E6E73] truncate mt-0.5">
                    {row.subtitle}
                  </div>
                </div>
                <span className="text-[11.5px] font-medium px-2.5 py-0.5 rounded-full bg-[#1F4E5F]/[0.08] text-[#1F4E5F] shrink-0">
                  {row.badge}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
