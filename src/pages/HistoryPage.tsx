import React, { useState } from 'react';
import { Clock, Calendar, Bookmark, Award, Shield, CheckCircle2, ChevronRight } from 'lucide-react';
import { PageId } from '../types';
import { MILESTONES } from '../data/collegeData';

interface HistoryPageProps {
  onNavigate: (page: PageId) => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<string>('all');

  const filteredMilestones = filter === 'all' 
    ? MILESTONES 
    : MILESTONES.filter(m => m.category === filter);

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase font-bold text-navy tracking-widest bg-navy-surface px-3 py-1 rounded border border-navy/20">
          Chronicles of Eminence
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">
          History & Institutional Milestones
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          From a pioneering Zilla School established in 1856 to one of Tamil Nadu's earliest autonomous research bastions, explore our 135+ year chronicle.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {[
            { id: 'all', label: 'All Milestones' },
            { id: 'origin', label: 'Inception (1856-1905)' },
            { id: 'autonomy', label: 'Autonomy (1978)' },
            { id: 'academic', label: 'Centenary & NAAC' },
            { id: 'infrastructure', label: 'Campus Move (1925)' },
            { id: 'research', label: 'DST-FIST & Research' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                filter === cat.id
                  ? 'bg-navy text-white shadow'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Layout */}
      <div className="relative border-l-2 border-navy/30 ml-4 md:ml-32 space-y-8 pl-6 md:pl-10">
        {filteredMilestones.map((item, idx) => (
          <div key={idx} className="relative group">
            {/* Year Node Marker */}
            <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-white border-4 border-navy flex items-center justify-center shadow-md">
            </div>

            <div className="clean-card p-6 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                <span className="text-2xl sm:text-3xl font-black font-display text-navy">
                  {item.year}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded bg-navy-surface text-navy font-bold border border-navy/20">
                  {item.category}
                </span>
              </div>

              <h3 className="text-lg font-bold text-navy">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>

              <div className="pt-2 text-xs font-mono text-slate-500 flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>Significance:</strong> {item.significance}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
