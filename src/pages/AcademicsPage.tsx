import React from 'react';
import { ChevronRight } from 'lucide-react';
import { PageId } from '../types';

interface AcademicsPageProps {
  onNavigate: (page: PageId) => void;
}

export const AcademicsPage: React.FC<AcademicsPageProps> = ({ onNavigate }) => {
  const academicPillars = [
    {
      title: "Choice Based Credit System (CBCS)",
      desc: "Flexible credit-based modular architecture allowing students to select core subjects, interdisciplinary electives, and skill enhancement papers tailored to their career aspirations."
    },
    {
      title: "Outcome Based Education (OBE)",
      desc: "Curricula mapped to Programme Outcomes (POs), Programme Specific Outcomes (PSOs), and Course Outcomes (COs) using Bloom's Revised Taxonomy."
    },
    {
      title: "Continuous Internal Assessment (CIA)",
      desc: "Comprehensive 25:75 or 40:60 assessment model incorporating periodic mid-term tests, seminar presentations, laboratory viva-voce, and analytical assignments."
    },
    {
      title: "Value-Added & Certificate Courses",
      desc: "Over 40+ industry-aligned certificate courses in Data Analytics, CA Foundation, Digital Marketing, Herbal Formulation, and Spoken Languages."
    }
  ];

  return (
    <div className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 font-sans">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-block text-xs font-sans tracking-wider text-navy uppercase font-bold px-3.5 py-1.5 rounded-full bg-navy-surface border border-navy/20">
          UGC Autonomous Framework
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-navy tracking-tight">
          Academic Ecosystem & Regulations
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Pioneering autonomous academic excellence since 1978. Blending intellectual rigor with modern technological competencies and ethical formation.
        </p>

        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => onNavigate('programmes')}
            className="px-6 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs sm:text-sm font-semibold flex items-center space-x-2 shadow-md transition-all"
          >
            <span>Explore All Programmes</span>
            <ChevronRight className="w-4 h-4 text-gold" />
          </button>
          <button
            onClick={() => onNavigate('departments')}
            className="px-6 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-navy text-xs sm:text-sm font-semibold border border-slate-300 shadow-xs transition-all"
          >
            Browse 22 Departments
          </button>
        </div>
      </div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {academicPillars.map((pillar, idx) => (
          <div key={idx} className="clean-card p-6 sm:p-8 space-y-2.5">
            <span className="text-xs font-sans text-gold-dark font-bold uppercase tracking-wider block">
              Academic Pillar 0{idx + 1}
            </span>
            <h3 className="text-xl font-bold text-navy">{pillar.title}</h3>
            <p className="text-sm text-slate-700 leading-relaxed">{pillar.desc}</p>
          </div>
        ))}
      </div>

      {/* Evaluation & Grading Schema */}
      <div className="clean-card p-6 sm:p-10 space-y-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-sans text-gold-dark uppercase tracking-widest font-bold block">
            Evaluation Pattern
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-bold text-navy">
            Autonomous Examination & Grading System
          </h2>
          <p className="text-sm text-slate-700">
            Adhering to UGC guidelines, the college implements a 10-point cumulative grade point average (CGPA) system.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200">
            <span className="text-xl font-extrabold font-sans text-navy">9.0 - 10.0</span>
            <span className="text-xs font-sans font-bold text-gold-dark block mt-1">O (Outstanding)</span>
            <p className="text-xs text-slate-600 mt-1">First Class with Distinction</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200">
            <span className="text-xl font-extrabold font-sans text-navy">8.0 - 8.9</span>
            <span className="text-xs font-sans font-bold text-gold-dark block mt-1">D+ / D (Distinction)</span>
            <p className="text-xs text-slate-600 mt-1">First Class with Exemplary</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200">
            <span className="text-xl font-extrabold font-sans text-navy">7.0 - 7.9</span>
            <span className="text-xs font-sans font-bold text-gold-dark block mt-1">A+ / A (Very Good)</span>
            <p className="text-xs text-slate-600 mt-1">First Class Standard</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200">
            <span className="text-xl font-extrabold font-sans text-navy">6.0 - 6.9</span>
            <span className="text-xs font-sans font-bold text-gold-dark block mt-1">B+ / B (Good)</span>
            <p className="text-xs text-slate-600 mt-1">Second Class Standard</p>
          </div>
        </div>
      </div>
    </div>
  );
};
