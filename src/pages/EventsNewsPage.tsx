import React, { useState } from 'react';
import { Calendar, ChevronRight, X } from 'lucide-react';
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
    <div className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 font-sans">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-block text-xs font-sans tracking-wider text-navy uppercase font-bold px-3.5 py-1.5 rounded-full bg-navy-surface border border-navy/20">
          Official Institutional Bulletin
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-navy tracking-tight">
          News, Events & Academic Circulars
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Stay informed with real-time autonomous examination schedules, admissions circulars, scientific symposia, and campus events.
        </p>

        {/* Category Filters */}
        <div className="pt-4 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-navy text-white shadow-md'
                  : 'bg-white text-slate-700 hover:text-navy border border-slate-300 hover:border-navy'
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
            className="clean-card p-6 sm:p-8 flex flex-col justify-between group cursor-pointer"
            onClick={() => setActiveNotice(item)}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-sans">
                <span className="px-2.5 py-1 rounded-full bg-navy-surface text-navy border border-navy/15 font-bold">
                  {item.category}
                </span>
                <span className="text-slate-600 font-medium flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                  <span>{item.date}</span>
                </span>
              </div>

              <h3 className="text-lg font-bold text-navy group-hover:text-gold-dark transition-colors leading-snug">
                {item.title}
              </h3>

              <p className="text-sm text-slate-700 leading-relaxed line-clamp-3">
                {item.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm font-bold text-navy group-hover:text-gold-dark transition-colors">
              <span>Read Full Notification</span>
              <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {activeNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xl">
            <div className="flex items-start justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-sans font-bold bg-navy-surface text-navy border border-navy/20">
                {activeNotice.category} Notice
              </span>
              <button
                onClick={() => setActiveNotice(null)}
                className="text-slate-500 hover:text-navy p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="mt-4 text-xl font-bold font-sans text-navy leading-snug">
              {activeNotice.title}
            </h3>
            <p className="mt-1.5 text-xs font-semibold text-gold-dark">
              Published on: {activeNotice.date}
            </p>
            <p className="mt-4 text-sm text-slate-700 leading-relaxed">
              {activeNotice.summary}
            </p>

            <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end gap-3">
              {activeNotice.category === 'Examination' ? (
                <button
                  onClick={() => {
                    setActiveNotice(null);
                    onNavigate('examination');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs sm:text-sm font-semibold"
                >
                  Go to COE Portal
                </button>
              ) : activeNotice.category === 'Admission' ? (
                <button
                  onClick={() => {
                    setActiveNotice(null);
                    onNavigate('admissions');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs sm:text-sm font-semibold"
                >
                  Go to Admissions
                </button>
              ) : (
                <button
                  onClick={() => setActiveNotice(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy text-xs sm:text-sm font-semibold"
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
