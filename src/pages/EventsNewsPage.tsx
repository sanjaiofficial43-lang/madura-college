import React, { useState } from 'react';
import { Bell, Calendar, ChevronRight, X, ExternalLink, Filter, Sparkles } from 'lucide-react';
import { PageId } from '../types';
import { ANNOUNCEMENTS } from '../data/collegeData';

interface EventsNewsPageProps {
  onNavigate: (page: PageId) => void;
}

export const EventsNewsPage: React.FC<EventsNewsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeNotice, setActiveNotice] = useState<typeof ANNOUNCEMENTS[0] | null>(null);

  const categories = ['all', 'Examination', 'Admission', 'Research', 'Campus'];

  const filteredAnnouncements = selectedCategory === 'all'
    ? ANNOUNCEMENTS
    : ANNOUNCEMENTS.filter(a => a.category === selectedCategory);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono tracking-widest text-neoncyan uppercase font-bold px-3 py-1 rounded-full bg-electric/15 border border-electric/30">
          Official Institutional Bulletin
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-white">
          News, Events & Academic Circulars
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Stay informed with real-time autonomous examination schedules, admissions circulars, scientific symposia, and campus events.
        </p>

        {/* Category Filters */}
        <div className="pt-4 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-electric text-white border border-neoncyan shadow-md'
                  : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
              }`}
            >
              {cat === 'all' ? 'All Bulletins' : `${cat} Notices`}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Announcements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredAnnouncements.map((item) => (
          <div
            key={item.id}
            className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col justify-between group cursor-pointer"
            onClick={() => setActiveNotice(item)}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="px-2.5 py-0.5 rounded-full bg-electric/20 text-neoncyan border border-electric/30 font-semibold">
                  {item.category}
                </span>
                <span className="text-slate-400 flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.date}</span>
                </span>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-neoncyan transition-colors">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                {item.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-neoncyan">
              <span>Read Full Notification</span>
              <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {activeNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 border border-electric/40 shadow-2xl">
            <div className="flex items-start justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-electric/20 text-neoncyan border border-electric/30">
                {activeNotice.category} Notice
              </span>
              <button
                onClick={() => setActiveNotice(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="mt-4 text-xl font-bold font-display text-white">
              {activeNotice.title}
            </h3>
            <p className="mt-1 text-xs font-mono text-neoncyan">
              Published on: {activeNotice.date}
            </p>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              {activeNotice.summary}
            </p>

            <div className="mt-6 pt-4 border-t border-white/10 flex justify-end gap-3">
              {activeNotice.category === 'Examination' ? (
                <button
                  onClick={() => {
                    setActiveNotice(null);
                    onNavigate('examination');
                  }}
                  className="px-4 py-2 rounded-xl bg-electric text-white text-xs font-semibold"
                >
                  Go to COE Portal
                </button>
              ) : activeNotice.category === 'Admission' ? (
                <button
                  onClick={() => {
                    setActiveNotice(null);
                    onNavigate('admissions');
                  }}
                  className="px-4 py-2 rounded-xl bg-electric text-white text-xs font-semibold"
                >
                  Go to Admissions
                </button>
              ) : (
                <button
                  onClick={() => setActiveNotice(null)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-semibold"
                >
                  Close
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
