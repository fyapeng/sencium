import { useState } from 'react';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { READING_NOTES } from '../data/senciumData';

export function ReadingNotesPage() {
  const [filter, setFilter] = useState<'all' | 'medicine' | 'books' | 'humanities'>('all');

  const items =
    filter === 'all' ? READING_NOTES : READING_NOTES.filter((n) => n.category === filter);

  const themeRouteMap: Record<string, string> = {
    生活: '/sheng',
    衰老: '/lao',
    病痛: '/bing',
    死亡: '/si',
  };

  return (
    <div className="bg-[#FAF9F5] text-[#141413]">
      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 pt-16 pb-12 border-b border-[#141413]/10">
        <div className="max-w-3xl space-y-4">
          <div className="font-mono-tab text-[12px] tracking-[0.18em] uppercase text-[#C96442]">
            READING NOTES &amp; BOOKSHELF
          </div>
          <h1 className="font-editorial text-[28px] sm:text-[36px] [text-wrap:balance] font-bold leading-[1.16] tracking-[-0.02em]">
            阅读札记
          </h1>
          <p className="text-[16px] leading-[1.78] text-[#575652]">
            临床医学通识、阅读方法书单，以及关于生活、衰老与有限的人文随笔——把跨出学科边界的书与思考留在这里。
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { id: 'all', label: '全部札记' },
            { id: 'medicine', label: '医学与诊疗' },
            { id: 'books', label: '书单与方法' },
            { id: 'humanities', label: '人文与随笔' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#141413] text-[#FAF9F5]'
                  : 'bg-[#F0EFEA] text-[#141413] hover:bg-[#E5E2D8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((note) => (
            <article
              key={note.id}
              className="rounded-2xl bg-[#F0EFEA] border border-[#141413]/10 p-7 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 text-[12px]">
                  <span className="font-mono-tab uppercase tracking-[0.14em] text-[#C96442]">
                    {note.catLabel}
                  </span>
                  <span className="font-mono-tab text-[#7A7872]">{note.date}</span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="font-editorial text-[22px] sm:text-[24px] font-bold leading-snug">
                    {note.title}
                  </h2>
                  <div className="flex items-center gap-1.5 text-[13px] text-[#7A7872]">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>{note.bookOrTopic}</span>
                  </div>
                </div>

                <p className="text-[14.5px] leading-[1.82] text-[#575652]">{note.summary}</p>

                <ul className="space-y-1.5 pt-2 border-t border-[#141413]/8">
                  {note.highlights.map((h) => (
                    <li key={h} className="text-[13.5px] text-[#3F3E3B] leading-[1.68] flex gap-2">
                      <span className="text-[#C96442]">·</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#141413]/8 text-[13px]">
                <Link
                  to={themeRouteMap[note.themeTag] ?? '/sheng'}
                  className="inline-flex items-center gap-1 text-[#141413] font-medium hover:text-[#C96442] transition-colors"
                >
                  关联主题：{note.themeTag} <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
