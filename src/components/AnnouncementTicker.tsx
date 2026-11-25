import React, { useState } from 'react';
import { Bell, ChevronRight, X, ExternalLink } from 'lucide-react';
import { ANNOUNCEMENTS } from '../data/collegeData';
import { PageId } from '../types';

interface AnnouncementTickerProps {
  onNavigate: (page: PageId) => void;
}

export const AnnouncementTicker: React.FC<AnnouncementTickerProps> = ({ onNavigate }) => {
  const [selectedNotice, setSelectedNotice] = useState<typeof ANNOUNCEMENTS[0] | null>(null);

  return (
    <>
      <div className="bg-surface-muted border-b border-surface-border py-2 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          {/* Label */}
          <div className="flex items-center space-x-2 shrink-0 pr-4 border-r border-slate-300">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-crimson text-white uppercase tracking-wider flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping mr-1"></span>
              <span>FLASH NEWS</span>
            </span>
          </div>

          {/* Marquee text */}
          <div className="flex-1 overflow-x-hidden mx-4 whitespace-nowrap group">
            <div className="inline-flex items-center space-x-10 animate-marquee group-hover:[animation-play-state:paused]">
              {ANNOUNCEMENTS.map((ann) => (
                <button
                  key={ann.id}
                  onClick={() => setSelectedNotice(ann)}
                  className="inline-flex items-center space-x-2 text-slate-700 hover:text-navy font-medium transition-colors text-left"
                >
                  <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-navy text-white">
                    {ann.badge || ann.category}
                  </span>
                  <span className="hover:underline">{ann.title}</span>
                  <span className="text-slate-400 font-mono text-[11px]">[{ann.date}]</span>
                </button>
              ))}
            </div>
          </div>

          {/* View all */}
          <div className="hidden sm:flex items-center space-x-1 shrink-0 text-navy font-semibold hover:text-navy-light cursor-pointer">
            <button
              onClick={() => onNavigate('events-news')}
              className="flex items-center space-x-1 text-xs"
            >
              <span>All Circulars</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Modal View for detailed announcement */}
      {selectedNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-2xl">
            <div className="flex items-start justify-between">
              <span className="px-2.5 py-1 rounded text-xs font-bold bg-navy text-white">
                {selectedNotice.category} Notice
              </span>
              <button
                onClick={() => setSelectedNotice(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="mt-4 text-xl font-bold text-navy leading-snug">
              {selectedNotice.title}
            </h3>

            <p className="mt-2 text-xs font-mono text-slate-500">
              Published on: {selectedNotice.date}
            </p>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              {selectedNotice.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-3 pt-4 border-t border-slate-100">
              {selectedNotice.category === 'Examination' ? (
                <button
                  onClick={() => {
                    setSelectedNotice(null);
                    onNavigate('examination');
                  }}
                  className="px-4 py-2 rounded-lg bg-navy hover:bg-navy-light text-white text-xs font-semibold flex items-center space-x-2 transition-all"
                >
                  <span>Open COE Examination Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              ) : selectedNotice.category === 'Admission' ? (
                <button
                  onClick={() => {
                    setSelectedNotice(null);
                    onNavigate('admissions');
                  }}
                  className="px-4 py-2 rounded-lg bg-navy hover:bg-navy-light text-white text-xs font-semibold flex items-center space-x-2 transition-all"
                >
                  <span>Go to Admissions Portal</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setSelectedNotice(null);
                    onNavigate('events-news');
                  }}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center space-x-2 transition-all"
                >
                  <span>View All Circulars</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
