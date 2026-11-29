import React, { useState, useMemo } from 'react';
import { Search, Mail } from 'lucide-react';
import { PageId } from '../types';
import { DEPARTMENTS } from '../data/collegeData';

interface FacultyPageProps {
  onNavigate: (page: PageId) => void;
}

export const FacultyPage: React.FC<FacultyPageProps> = ({ onNavigate: _onNavigate }) => {
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');

  // Realistic faculty sample derived from actual departments
  const sampleFaculty = [
    { name: "Dr. J. Suresh", dept: "Department of Physics", role: "Principal & Associate Professor", qual: "M.Sc., M.Phil., Ph.D.", exp: 28, spec: "Condensed Matter Physics & Nanomaterials", isGuide: true, email: "principal@maduracollege.edu.in" },
    { name: "Dr. S. Sivaramakrishnan", dept: "Department of Physics", role: "Associate Professor & Head", qual: "M.Sc., Ph.D.", exp: 24, spec: "Thin Films & Crystal Growth", isGuide: true, email: "physics.hod@maduracollege.edu.in" },
    { name: "Dr. A. Xavier", dept: "Department of Physics", role: "Associate Professor & COE", qual: "M.Sc., M.Phil., B.Ed., Ph.D.", exp: 26, spec: "Optoelectronic Materials & Spectroscopy", isGuide: true, email: "coe@maduracollege.edu.in" },
    { name: "Dr. R. Ramachandran", dept: "Department of Chemistry", role: "Associate Professor & Head", qual: "M.Sc., Ph.D.", exp: 22, spec: "Synthetic Organic & Coordination Polymers", isGuide: true, email: "chem.hod@maduracollege.edu.in" },
    { name: "Dr. K. Muthuvel", dept: "Department of Mathematics", role: "Associate Professor & Head", qual: "M.Sc., M.Phil., Ph.D.", exp: 21, spec: "Graph Theory & Topology", isGuide: true, email: "maths.hod@maduracollege.edu.in" },
    { name: "Dr. S. Karuppusamy", dept: "Department of Botany", role: "Associate Professor & Deputy COE", qual: "M.Sc., F.I.A.T., Ph.D.", exp: 20, spec: "Angiosperm Taxonomy & Ethnobotany", isGuide: true, email: "botany.karuppusamy@maduracollege.edu.in" },
    { name: "Dr. G. Sivagnanam", dept: "Department of Commerce", role: "Associate Professor & Head", qual: "M.Com., M.Phil., Ph.D.", exp: 25, spec: "Banking Innovations & Capital Markets", isGuide: true, email: "commerce.hod@maduracollege.edu.in" },
    { name: "Dr. M. Premkumar", dept: "Department of Computer Science & IT", role: "Associate Professor & Head", qual: "M.C.A., M.Phil., Ph.D.", exp: 19, spec: "Artificial Intelligence & Cloud Analytics", isGuide: true, email: "cs.hod@maduracollege.edu.in" },
    { name: "Dr. V. Perumal", dept: "Department of Tamil", role: "Associate Professor & Head", qual: "M.A., M.Phil., Ph.D.", exp: 27, spec: "Sangam Epigraphy & Classical Poetics", isGuide: true, email: "tamil.hod@maduracollege.edu.in" },
    { name: "Dr. R. Subramanian", dept: "Department of English", role: "Associate Professor & Head", qual: "M.A., M.Phil., Ph.D.", exp: 23, spec: "Postcolonial Literature & Translation Studies", isGuide: true, email: "english.hod@maduracollege.edu.in" },
    { name: "Dr. K. Senthil Kumar", dept: "Department of Economics", role: "Associate Professor & Head", qual: "M.A., Ph.D.", exp: 18, spec: "Development Economics & Public Finance", isGuide: true, email: "economics.hod@maduracollege.edu.in" },
    { name: "Dr. P. Sundararaj", dept: "Department of Zoology", role: "Associate Professor & Head", qual: "M.Sc., Ph.D.", exp: 22, spec: "Aquaculture & Environmental Toxicology", isGuide: true, email: "zoology.hod@maduracollege.edu.in" }
  ];

  const filteredFaculty = useMemo(() => {
    return sampleFaculty.filter((f) => {
      const matchDept = selectedDept === 'all' || f.dept === selectedDept;
      const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
                          f.spec.toLowerCase().includes(search.toLowerCase()) ||
                          f.role.toLowerCase().includes(search.toLowerCase());
      return matchDept && matchSearch;
    });
  }, [search, selectedDept]);

  return (
    <div className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 font-sans">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-block text-xs font-sans tracking-wider text-navy uppercase font-bold px-3.5 py-1.5 rounded-full bg-navy-surface border border-navy/20">
          Faculty Directory & Research Mentors
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-navy tracking-tight">
          Our Distinguished Faculty
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Over 220+ accomplished scholars, authors, and recognized Ph.D. supervisors committed to academic rigor, empirical scholarship, and student mentorship.
        </p>

        {/* Filter Controls */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search faculty by name or specialization..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-medium focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
            />
          </div>

          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="w-full sm:w-auto px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
          >
            <option value="all">All Departments</option>
            {DEPARTMENTS.map(d => (
              <option key={d.id} value={d.name}>{d.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Faculty Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFaculty.map((fac, idx) => (
          <div key={idx} className="clean-card p-6 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-navy text-gold border border-navy-light flex items-center justify-center font-bold font-sans text-lg shadow-sm">
                  {fac.name.split(' ').pop()?.[0] || 'M'}
                </div>
                {fac.isGuide && (
                  <span className="text-[11px] font-sans font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Ph.D. Supervisor
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-navy group-hover:text-gold-dark transition-colors">
                  {fac.name}
                </h3>
                <p className="text-xs font-semibold text-gold-dark mt-0.5">{fac.qual}</p>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 mt-1">{fac.role}</p>
                <p className="text-xs font-medium text-slate-600">{fac.dept}</p>
              </div>

              <div className="pt-3 border-t border-slate-200 text-xs sm:text-sm text-slate-700">
                <span className="text-navy font-bold block text-[11px] font-sans uppercase tracking-wider">
                  Thrust Area / Specialization:
                </span>
                <span className="mt-0.5 block">{fac.spec}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs">
              <span className="text-slate-600 font-semibold">{fac.exp}+ Years Exp</span>
              <a
                href={`mailto:${fac.email}`}
                className="text-navy hover:text-gold-dark font-bold flex items-center space-x-1 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
