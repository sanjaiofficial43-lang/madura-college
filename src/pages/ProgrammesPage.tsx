import React, { useState, useMemo } from 'react';
import { GraduationCap, Clock, Award, BookOpen, CheckCircle2, ArrowRight, Search, Sparkles } from 'lucide-react';
import { PageId } from '../types';
import { PROGRAMMES } from '../data/collegeData';

interface ProgrammesPageProps {
  onNavigate: (page: PageId) => void;
}

export const ProgrammesPage: React.FC<ProgrammesPageProps> = ({ onNavigate }) => {
  const [levelFilter, setLevelFilter] = useState<'all' | 'UG' | 'PG' | 'Ph.D.'>('all');
  const [streamFilter, setStreamFilter] = useState<'all' | 'Aided' | 'Self-Finance'>('all');
  const [search, setSearch] = useState('');

  const filteredProgrammes = useMemo(() => {
    return PROGRAMMES.filter(p => {
      const matchLevel = levelFilter === 'all' || p.level === levelFilter;
      const matchStream = streamFilter === 'all' || p.stream === streamFilter;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                          p.department.toLowerCase().includes(search.toLowerCase()) ||
                          p.code.toLowerCase().includes(search.toLowerCase());
      return matchLevel && matchStream && matchSearch;
    });
  }, [levelFilter, streamFilter, search]);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Page Header with High-Contrast Dark Text */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="flex items-center justify-center space-x-2">
          <span className="h-0.5 w-6 bg-gold inline-block"></span>
          <span className="text-xs font-mono uppercase font-bold text-navy tracking-widest bg-navy-surface px-3.5 py-1 rounded border border-navy/20">
            Curriculum & Degree Blueprints
          </span>
          <span className="h-0.5 w-6 bg-gold inline-block"></span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-navy">
          Programmes Offered (UG, PG & Ph.D.)
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
          Comprehensive degree offerings crafted under autonomous academic freedom, designed to blend deep conceptual grounding with modern laboratory research and corporate readiness.
        </p>

        {/* Search & Filter Controls with Bold Dark Typography */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-navy absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by course name, department or code..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border-2 border-slate-300 text-slate-900 placeholder-slate-500 text-xs font-semibold focus:outline-none focus:border-navy shadow-xs"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {(['all', 'UG', 'PG', 'Ph.D.'] as const).map(lvl => (
              <button
                key={lvl}
                onClick={() => setLevelFilter(lvl)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all ${
                  levelFilter === lvl
                    ? 'bg-navy text-white shadow-md'
                    : 'bg-white text-slate-800 hover:bg-slate-100 border border-slate-300 shadow-xs'
                }`}
              >
                {lvl === 'all' ? 'All Degrees' : lvl}
              </button>
            ))}

            {(['all', 'Aided', 'Self-Finance'] as const).map(str => (
              <button
                key={str}
                onClick={() => setStreamFilter(str)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all ${
                  streamFilter === str
                    ? 'bg-navy text-white shadow-md'
                    : 'bg-white text-slate-800 hover:bg-slate-100 border border-slate-300 shadow-xs'
                }`}
              >
                {str === 'all' ? 'All Streams' : str}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Programme Cards with Subject-Specific Background Visuals and Bold Dark Text */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProgrammes.map((prog) => (
          <div
            key={prog.id}
            className="clean-card overflow-hidden rounded-2xl border-2 border-slate-200 hover:border-gold hover:shadow-xl transition-all duration-300 flex flex-col justify-between group bg-white"
          >
            <div>
              {/* Subject-Specific Background Image Header */}
              <div className="h-44 sm:h-48 overflow-hidden relative border-b border-slate-200">
                <img
                  src={prog.image}
                  alt={prog.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/40 to-black/30"></div>
                
                {/* Badges on Image */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-navy/95 text-gold font-mono font-bold text-xs uppercase shadow-sm border border-gold/40">
                    {prog.level} • {prog.stream}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/95 text-navy font-mono font-bold text-[11px] shadow-sm">
                    {prog.duration}
                  </span>
                </div>

                {/* Course Name & Code Overlay at Base of Image */}
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-gold text-navy font-black tracking-wider uppercase mb-1 inline-block shadow-xs">
                    {prog.code}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold font-display text-white drop-shadow-md leading-tight">
                    {prog.name}
                  </h3>
                </div>
              </div>

              {/* Clean White Card Body with Bold Dark Text */}
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-navy bg-slate-100 px-2.5 py-1 rounded border border-slate-200">
                    {prog.department}
                  </span>
                </div>

                <p className="text-xs text-slate-800 leading-relaxed font-medium">
                  {prog.description}
                </p>

                {/* Eligibility Box with Dark Readable Words */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1">
                  <strong className="text-[11px] font-mono font-bold uppercase text-navy block tracking-wide">
                    Eligibility Criteria:
                  </strong>
                  <p className="text-xs text-slate-900 font-semibold leading-relaxed">
                    {prog.eligibility}
                  </p>
                </div>

                {/* Key Curriculum Modules with Dark Words */}
                <div className="pt-1 space-y-1.5">
                  <strong className="text-[11px] font-mono font-bold uppercase text-navy block tracking-wide">
                    Key Curriculum Modules:
                  </strong>
                  <div className="space-y-1.5">
                    {prog.highlights.map((h, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-slate-900 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 mt-0.5 shrink-0" />
                        <span className="leading-snug">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card Footer */}
            <div className="p-5 pt-0 border-t border-slate-100 mt-3 flex items-center justify-between bg-slate-50/60 py-3">
              <span className="text-xs font-mono font-extrabold text-navy">
                {prog.seats ? `${prog.seats} Sanctioned Seats` : 'Research Scholar Quota'}
              </span>

              <button
                onClick={() => onNavigate('admissions')}
                className="px-4 py-2 rounded-lg bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold font-mono uppercase transition-all shadow-xs flex items-center space-x-1.5"
              >
                <span>Apply</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
