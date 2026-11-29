import React, { useState, useMemo } from 'react';
import { Building2, Search, Users, FlaskConical, ArrowRight, CheckCircle2 } from 'lucide-react';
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
    <div className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 font-sans">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-block text-xs font-sans tracking-wider text-navy uppercase font-bold px-3.5 py-1.5 rounded-full bg-navy-surface border border-navy/20">
          Academic Centers of Excellence
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-navy tracking-tight">
          Academic Departments
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          The Madura College houses 22 distinguished departments spanning the fundamental sciences, commercial sciences, humanities, and classical languages.
        </p>

        {/* Search & Filter Controls */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by department name, code, or research area..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-medium focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-1.5">
            {streams.map((stream) => (
              <button
                key={stream}
                onClick={() => setSelectedStream(stream)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedStream === stream
                    ? 'bg-navy text-white shadow-md'
                    : 'bg-white text-slate-700 hover:text-navy border border-slate-300 hover:border-navy'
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
            className="clean-card p-6 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-sans mb-3">
                <span className="px-2.5 py-0.5 rounded bg-navy-surface text-navy border border-navy/15 font-bold font-mono">
                  {dept.code}
                </span>
                <span className="text-slate-600 font-semibold">Est. {dept.established}</span>
              </div>

              <h3 className="text-lg font-bold text-navy group-hover:text-gold-dark transition-colors">
                {dept.name}
              </h3>
              <p className="text-xs font-semibold text-slate-600 mt-1">
                Head: {dept.headOfDepartment}
              </p>

              <p className="text-sm text-slate-700 mt-3 line-clamp-2 leading-relaxed">
                {dept.description}
              </p>

              <div className="mt-4 pt-4 border-t border-slate-200 space-y-2.5">
                <div>
                  <span className="text-[11px] font-sans font-bold uppercase text-gold-dark block">
                    Programmes Offered:
                  </span>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {dept.programmesOffered.map((p, i) => (
                      <span key={i} className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-surface-alt text-slate-800 border border-slate-200">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-slate-700 pt-1">
                  <span className="font-bold text-navy">Research Focus: </span>
                  <span className="line-clamp-1">{dept.researchFocus}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600 flex items-center space-x-1.5">
                <Users className="w-4 h-4 text-gold-dark" />
                <span>{dept.facultyCount} Faculty Members</span>
              </span>
              <button
                onClick={() => setActiveDeptModal(dept)}
                className="text-xs sm:text-sm font-bold text-navy hover:text-gold-dark flex items-center space-x-1 transition-colors"
              >
                <span>Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Department Detail Modal */}
      {activeDeptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-sans font-bold text-navy uppercase tracking-wider bg-navy-surface border border-navy/15 px-3 py-1 rounded-full">
                  {activeDeptModal.stream} • Est. {activeDeptModal.established}
                </span>
                <h3 className="text-2xl font-bold text-navy font-sans mt-2.5">
                  {activeDeptModal.name}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                  Department Code: {activeDeptModal.code} | Head: {activeDeptModal.headOfDepartment}
                </p>
              </div>
              <button
                onClick={() => setActiveDeptModal(null)}
                className="text-slate-500 hover:text-navy p-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors font-bold"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm text-slate-700 leading-relaxed">
              <p>{activeDeptModal.description}</p>

              <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-2">
                <h4 className="font-bold text-navy flex items-center space-x-2">
                  <FlaskConical className="w-4 h-4 text-gold-dark" />
                  <span>Research Specializations & Thrust Areas</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-700">{activeDeptModal.researchFocus}</p>
              </div>

              {activeDeptModal.labFacilities && (
                <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-2">
                  <h4 className="font-bold text-navy flex items-center space-x-2">
                    <Building2 className="w-4 h-4 text-gold-dark" />
                    <span>Specialized Laboratories & Infrastructure</span>
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                    {activeDeptModal.labFacilities.map((lab, idx) => (
                      <li key={idx} className="flex items-center space-x-1.5 text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{lab}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-4 rounded-xl bg-navy-surface border border-navy/15 space-y-2">
                <h4 className="font-bold text-navy">Degree Programmes Offered</h4>
                <div className="flex flex-wrap gap-2">
                  {activeDeptModal.programmesOffered.map((p, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-white text-navy text-xs font-semibold border border-navy/20">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end gap-3">
              <button
                onClick={() => {
                  setActiveDeptModal(null);
                  onNavigate('admissions');
                }}
                className="px-5 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs sm:text-sm font-semibold shadow-md transition-all"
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
