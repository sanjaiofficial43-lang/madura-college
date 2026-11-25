import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, BookOpen, GraduationCap, Building2, FileText, ArrowRight } from 'lucide-react';
import { DEPARTMENTS, PROGRAMMES } from '../data/collegeData';
import { PageId } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const results: Array<{
      title: string;
      category: 'Department' | 'Programme' | 'Institutional Page';
      desc: string;
      action: () => void;
    }> = [];

    // Search Departments
    DEPARTMENTS.forEach(dept => {
      if (
        dept.name.toLowerCase().includes(q) ||
        dept.code.toLowerCase().includes(q) ||
        dept.researchFocus.toLowerCase().includes(q)
      ) {
        results.push({
          title: dept.name,
          category: 'Department',
          desc: `${dept.stream} • Est. ${dept.established} • Head: ${dept.headOfDepartment}`,
          action: () => {
            onClose();
            onNavigate('departments');
          }
        });
      }
    });

    // Search Programmes
    PROGRAMMES.forEach(prog => {
      if (
        prog.name.toLowerCase().includes(q) ||
        prog.department.toLowerCase().includes(q) ||
        prog.level.toLowerCase().includes(q)
      ) {
        results.push({
          title: `${prog.name} (${prog.level})`,
          category: 'Programme',
          desc: `${prog.stream} • ${prog.duration} • ${prog.department}`,
          action: () => {
            onClose();
            onNavigate('programmes');
          }
        });
      }
    });

    // Institutional Pages
    const pages: Array<{ name: string; id: PageId; desc: string }> = [
      { name: "About The Madura College", id: "about", desc: "History, emblem, autonomous identity and accreditation" },
      { name: "Autonomous Examination (COE)", id: "examination", desc: "Hall tickets, semester timetables, result lookups" },
      { name: "Admissions 2026-2027", id: "admissions", desc: "Eligibility criteria, prospectus download, online enquiry" },
      { name: "Research & Innovation", id: "research", desc: "DST-FIST research centers, guides, publications, PhD programs" },
      { name: "Campus Infrastructure & Facilities", id: "infrastructure", desc: "130-acre campus, blocks, labs, auditorium" },
      { name: "Placements & Training", id: "placements", desc: "Recruiters, package statistics, training cell" },
      { name: "Campus Life & NCC/NSS", id: "campus-life", desc: "NCC Army & Navy, NSS, sports pavilion, cultural fests" },
      { name: "Dr. S. Radhakrishnan Central Library", id: "library", desc: "1,10,000+ volumes, INFLIBNET N-LIST, manuscripts" },
      { name: "Madura College Alumni Association", id: "alumni", desc: "Distinguished alumni hall of fame, registered 1945" },
      { name: "Contact & Campus Directory", id: "contact", desc: "Vidya Nagar T.P.K. Road address, route map, telephone directory" }
    ];

    pages.forEach(p => {
      if (p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)) {
        results.push({
          title: p.name,
          category: 'Institutional Page',
          desc: p.desc,
          action: () => {
            onClose();
            onNavigate(p.id);
          }
        });
      }
    });

    return results.slice(0, 8);
  }, [query, onNavigate, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-navy-dark/60 backdrop-blur-sm p-4 sm:p-6 md:p-20 flex justify-center items-start">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 bg-surface-muted">
          <Search className="w-5 h-5 text-navy mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search departments, courses, COE, admissions, research..."
            className="w-full bg-transparent text-slate-800 placeholder-slate-400 focus:outline-none text-sm font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-slate-400 hover:text-slate-600 p-1 mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="text-[11px] font-mono bg-white text-slate-500 px-2 py-0.5 rounded border border-slate-200 hidden sm:inline-block">
            ESC
          </span>
        </div>

        {/* Results Area */}
        <div className="p-3 max-h-[60vh] overflow-y-auto">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-slate-500">
              <p className="text-sm font-medium text-slate-700">Quick Searches</p>
              <div className="flex flex-wrap justify-center gap-2 mt-3">
                {['Physics', 'Commerce', 'Computer Science', 'Admissions', 'COE Results', 'Library', 'Scholarships'].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1 rounded-full text-xs bg-slate-100 hover:bg-navy hover:text-white text-slate-700 border border-slate-200 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="py-10 text-center text-slate-500">
              <p className="text-sm">No records found matching "{query}"</p>
              <p className="text-xs text-slate-400 mt-1">Try searching for department names or degrees.</p>
            </div>
          ) : (
            <div className="space-y-1">
              {searchResults.map((item, idx) => (
                <div
                  key={idx}
                  onClick={item.action}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-navy-surface border border-transparent hover:border-slate-200 cursor-pointer group transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded bg-slate-100 text-navy group-hover:bg-navy group-hover:text-gold transition-colors">
                      {item.category === 'Department' && <Building2 className="w-4 h-4" />}
                      {item.category === 'Programme' && <GraduationCap className="w-4 h-4" />}
                      {item.category === 'Institutional Page' && <FileText className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-navy group-hover:text-navy-light transition-colors">
                          {item.title}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-navy transition-all" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Search 22 Departments & 21 Portals</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
};
