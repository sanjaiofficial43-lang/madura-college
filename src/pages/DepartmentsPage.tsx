import React, { useState, useMemo } from 'react';
import { Building2, Search, Users, FlaskConical, BookOpen, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageId, Department } from '../types';
import { DEPARTMENTS } from '../data/collegeData';

interface DepartmentsPageProps {
  onNavigate: (page: PageId) => void;
}

export const DepartmentsPage: React.FC<DepartmentsPageProps> = ({ onNavigate }) => {
  const [selectedStream, setSelectedStream] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeDeptModal, setActiveDeptModal] = useState<Department | null>(null);

  const streams = ['all', 'Sciences', 'Commerce', 'Arts & Humanities', 'Languages'];

  const filteredDepts = useMemo(() => {
    return DEPARTMENTS.filter((dept) => {
      const matchesStream = selectedStream === 'all' || dept.stream === selectedStream;
      const matchesSearch = 
        dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dept.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dept.researchFocus.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStream && matchesSearch;
    });
  }, [selectedStream, searchQuery]);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono tracking-widest text-neoncyan uppercase font-bold px-3 py-1 rounded-full bg-electric/15 border border-electric/30">
          Academic Centers of Excellence
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-white">
          Academic Departments
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          The Madura College houses 22 distinguished departments spanning the fundamental sciences, commercial sciences, humanities, and classical languages.
        </p>

        {/* Search & Filter Controls */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-neoncyan absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by department name, code, or research area..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-neoncyan/50"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-1.5">
            {streams.map((stream) => (
              <button
                key={stream}
                onClick={() => setSelectedStream(stream)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                  selectedStream === stream
                    ? 'bg-electric text-white border border-neoncyan shadow-md'
                    : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
                }`}
              >
                {stream === 'all' ? 'All Disciplines' : stream}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Departments */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDepts.map((dept) => (
          <div
            key={dept.id}
            className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/10 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-3">
                <span className="px-2 py-0.5 rounded bg-electric/20 text-neoncyan border border-electric/30">
                  {dept.code}
                </span>
                <span className="text-slate-400">Est. {dept.established}</span>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-neoncyan transition-colors">
                {dept.name}
              </h3>
              <p className="text-xs font-mono text-slate-400 mt-1">
                Head: {dept.headOfDepartment}
              </p>

              <p className="text-xs text-slate-300 mt-3 line-clamp-2 leading-relaxed">
                {dept.description}
              </p>

              <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                <div>
                  <span className="text-[10px] font-mono uppercase text-neoncyan/80 block">
                    Programmes Offered:
                  </span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {dept.programmesOffered.map((p, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 pt-1">
                  <span className="font-semibold text-slate-300">Research Focus: </span>
                  <span className="line-clamp-1">{dept.researchFocus}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400 flex items-center space-x-1">
                <Users className="w-3.5 h-3.5 text-neoncyan" />
                <span>{dept.facultyCount} Faculty Members</span>
              </span>
              <button
                onClick={() => setActiveDeptModal(dept)}
                className="text-xs font-semibold text-neoncyan hover:text-white flex items-center space-x-1"
              >
                <span>Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Department Detail Modal */}
      {activeDeptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl glass-panel rounded-3xl p-6 sm:p-8 border border-electric/40 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-xs font-mono text-neoncyan uppercase tracking-wider bg-electric/20 px-2.5 py-0.5 rounded">
                  {activeDeptModal.stream} • Est. {activeDeptModal.established}
                </span>
                <h3 className="text-2xl font-bold text-white font-display mt-2">
                  {activeDeptModal.name}
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  Department Code: {activeDeptModal.code} | Head: {activeDeptModal.headOfDepartment}
                </p>
              </div>
              <button
                onClick={() => setActiveDeptModal(null)}
                className="text-slate-400 hover:text-white p-2 rounded-xl bg-white/5"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <p>{activeDeptModal.description}</p>

              <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-2">
                <h4 className="font-bold text-white flex items-center space-x-2">
                  <FlaskConical className="w-4 h-4 text-neoncyan" />
                  <span>Research Specializations & Thrust Areas</span>
                </h4>
                <p className="text-xs text-slate-300">{activeDeptModal.researchFocus}</p>
              </div>

              {activeDeptModal.labFacilities && (
                <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-2">
                  <h4 className="font-bold text-white flex items-center space-x-2">
                    <Building2 className="w-4 h-4 text-neoncyan" />
                    <span>Specialized Laboratories & Infrastructure</span>
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {activeDeptModal.labFacilities.map((lab, idx) => (
                      <li key={idx} className="flex items-center space-x-1.5 text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-neoncyan shrink-0" />
                        <span>{lab}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <h4 className="font-bold text-white">Degree Programmes Offered</h4>
                <div className="flex flex-wrap gap-2">
                  {activeDeptModal.programmesOffered.map((p, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-electric/20 text-neoncyan text-xs font-medium border border-electric/30">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex justify-end gap-3">
              <button
                onClick={() => {
                  setActiveDeptModal(null);
                  onNavigate('admissions');
                }}
                className="px-5 py-2.5 rounded-xl bg-electric hover:bg-electric-hover text-white text-xs font-semibold"
              >
                Apply for Programmes in this Department
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
