import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, ExternalLink, ArrowRight, BookOpen, Building2, ShieldCheck, FileText, GraduationCap, Compass, Layers } from 'lucide-react';
import { PageId } from '../types';
import { OFFICIAL_SITEMAP, SitemapSection, SitemapItem } from '../data/officialSitemap';

interface QuickPageFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export const QuickPageFinderModal: React.FC<QuickPageFinderModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'pages' | 'documents'>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearch('');
    }
  }, [isOpen]);

  // Handle ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredSections = useMemo(() => {
    const query = search.trim().toLowerCase();

    return OFFICIAL_SITEMAP.map(section => {
      const items = section.items.filter(item => {
        const matchesFilter =
          activeFilter === 'all' ||
          (activeFilter === 'documents' && item.isExternal) ||
          (activeFilter === 'pages' && !item.isExternal);

        const matchesQuery =
          !query ||
          item.title.toLowerCase().includes(query) ||
          section.title.toLowerCase().includes(query);

        return matchesFilter && matchesQuery;
      });

      return {
        ...section,
        items
      };
    }).filter(section => section.items.length > 0);
  }, [search, activeFilter]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-3 sm:pt-14 px-2 sm:px-4 bg-navy-dark/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl border-2 border-slate-300 overflow-hidden flex flex-col max-h-[92vh] sm:max-h-[85vh]">
        {/* Header Strip */}
        <div className="p-3.5 sm:p-5 bg-navy text-white flex items-center justify-between border-b border-navy-light shrink-0">
          <div className="flex items-center space-x-2.5 min-w-0">
            <span className="p-2 rounded-lg bg-gold text-navy font-bold shrink-0">
              <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center space-x-2">
                <h2 className="text-sm sm:text-lg font-display font-black text-white truncate">
                  Quick Page Finder & Directory
                </h2>
                <span className="hidden xs:inline-block text-[9px] sm:text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/20 text-gold uppercase font-bold shrink-0">
                  Sitemap
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300 truncate">
                Find any page, syllabus, regulation or official PDF document.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar & Category Filter Pills */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-navy absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Type to quickly find any page, department, syllabus, or PDF regulation..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border-2 border-slate-300 text-slate-900 placeholder-slate-500 text-xs sm:text-sm font-semibold focus:outline-none focus:border-navy shadow-xs"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-mono font-bold text-slate-600 uppercase">Filter:</span>
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-3 py-1 rounded-full text-xs font-bold font-mono transition-all ${
                  activeFilter === 'all'
                    ? 'bg-navy text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-300'
                }`}
              >
                All Links
              </button>
              <button
                onClick={() => setActiveFilter('pages')}
                className={`px-3 py-1 rounded-full text-xs font-bold font-mono transition-all ${
                  activeFilter === 'pages'
                    ? 'bg-navy text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-300'
                }`}
              >
                Website Pages
              </button>
              <button
                onClick={() => setActiveFilter('documents')}
                className={`px-3 py-1 rounded-full text-xs font-bold font-mono transition-all ${
                  activeFilter === 'documents'
                    ? 'bg-navy text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-300'
                }`}
              >
                Official PDF Documents
              </button>
            </div>

            <span className="text-xs font-mono font-bold text-navy">
              Showing {filteredSections.reduce((acc, s) => acc + s.items.length, 0)} items
            </span>
          </div>
        </div>

        {/* Directory Grid (Classified Multi-Column Tree) */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSections.map((section) => (
              <div
                key={section.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5 flex flex-col justify-between hover:border-navy transition-colors"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <button
                      onClick={() => {
                        onNavigate(section.page);
                        onClose();
                      }}
                      className="font-display font-black text-navy text-sm hover:text-gold-dark flex items-center space-x-1.5 uppercase tracking-wide text-left"
                    >
                      <span>{section.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-dark" />
                    </button>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-slate-600 font-bold border border-slate-200">
                      {section.items.length}
                    </span>
                  </div>

                  {/* Links List */}
                  <ul className="mt-2 space-y-1.5">
                    {section.items.map((item, idx) => (
                      <li key={idx}>
                        {item.isExternal && item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center justify-between text-xs text-slate-700 hover:text-navy hover:bg-white p-1.5 rounded transition-all font-medium"
                          >
                            <span className="truncate pr-2">{item.title}</span>
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-amber-100 text-amber-900 border border-amber-300 shrink-0 flex items-center space-x-0.5">
                              <span>PDF</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </span>
                          </a>
                        ) : (
                          <button
                            onClick={() => {
                              if (item.page) {
                                onNavigate(item.page);
                                onClose();
                              }
                            }}
                            className="w-full text-left flex items-center justify-between text-xs text-slate-800 hover:text-navy hover:bg-white p-1.5 rounded transition-all font-semibold"
                          >
                            <span className="truncate pr-2">• {item.title}</span>
                            <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-navy shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3.5 bg-slate-100 border-t border-slate-200 text-xs font-mono text-slate-600 flex items-center justify-between">
          <span>The Madura College (Autonomous) • Official Academic Portal Navigation</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-navy text-white text-xs font-bold font-mono hover:bg-navy-light uppercase"
          >
            Close Finder
          </button>
        </div>
      </div>
    </div>
  );
};
