import React from 'react';
import { BookOpen, GraduationCap, CheckCircle2, Award, FileText, ChevronRight, Sparkles } from 'lucide-react';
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
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono tracking-widest text-neoncyan uppercase font-bold px-3 py-1 rounded-full bg-electric/15 border border-electric/30">
          UGC Autonomous Framework
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-white">
          Academic Ecosystem & Regulations
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Pioneering autonomous academic excellence since 1978. Blending intellectual rigor with modern technological competencies and ethical formation.
        </p>

        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => onNavigate('programmes')}
            className="px-6 py-2.5 rounded-xl bg-electric hover:bg-electric-hover text-white text-xs font-semibold flex items-center space-x-2"
          >
            <span>Explore All Programmes</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onNavigate('departments')}
            className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold border border-white/10"
          >
            Browse 22 Departments
          </button>
        </div>
      </div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {academicPillars.map((pillar, idx) => (
          <div key={idx} className="glass-panel rounded-2xl p-6 sm:p-8 border border-electric/30 space-y-3">
            <span className="text-xs font-mono text-neoncyan font-bold uppercase tracking-wider">
              Academic Pillar 0{idx + 1}
            </span>
            <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{pillar.desc}</p>
          </div>
        ))}
      </div>

      {/* Evaluation & Grading Schema */}
      <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-white/10 space-y-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-mono text-neoncyan uppercase tracking-wider font-bold">
            Evaluation Pattern
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Autonomous Examination & Grading System
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Adhering to UGC guidelines, the college implements a 10-point cumulative grade point average (CGPA) system.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10">
            <span className="text-xl font-bold font-display text-white">9.0 - 10.0</span>
            <span className="text-xs font-mono text-neoncyan block mt-1">O (Outstanding)</span>
            <p className="text-[11px] text-slate-400 mt-1">First Class with Distinction</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10">
            <span className="text-xl font-bold font-display text-white">8.0 - 8.9</span>
            <span className="text-xs font-mono text-neoncyan block mt-1">D+ / D (Distinction)</span>
            <p className="text-[11px] text-slate-400 mt-1">First Class with Exemplary</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10">
            <span className="text-xl font-bold font-display text-white">7.0 - 7.9</span>
            <span className="text-xs font-mono text-neoncyan block mt-1">A+ / A (Very Good)</span>
            <p className="text-[11px] text-slate-400 mt-1">First Class Standard</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10">
            <span className="text-xl font-bold font-display text-white">6.0 - 6.9</span>
            <span className="text-xs font-mono text-neoncyan block mt-1">B+ / B (Good)</span>
            <p className="text-[11px] text-slate-400 mt-1">Second Class Standard</p>
          </div>
        </div>
      </div>
    </div>
  );
};
