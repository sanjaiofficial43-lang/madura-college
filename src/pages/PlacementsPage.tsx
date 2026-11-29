import React from 'react';
import { Briefcase, Building2, TrendingUp, Award, CheckCircle2, Phone, Mail, ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { CompanyLogo } from '../components/CompanyLogo';
import { PLACEMENTS, RECRUITERS, RECRUITER_LOGOS } from '../data/collegeData';

interface PlacementsPageProps {
  onNavigate: (page: PageId) => void;
}

export const PlacementsPage: React.FC<PlacementsPageProps> = ({ onNavigate }) => {
  const trainingModules = [
    { semester: "Semester 3 & 4", title: "Foundational Aptitude & Verbal Ability", desc: "Quantitative problem solving, logical deduction, reading comprehension, and business English grammar." },
    { semester: "Semester 5", title: "Technical Skills & Domain Coding", desc: "Python, Java, Full-stack Web Development, SQL Databases, Tally ERP, and FinTech data analytics." },
    { semester: "Semester 6", title: "Corporate Readiness & Mock Drives", desc: "Group discussions, resume building workshops, technical mock interviews, and HR etiquette simulation." }
  ];

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase font-bold text-navy tracking-widest bg-navy-surface px-3 py-1 rounded border border-navy/20">
          Career Development & Placement Cell
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">
          Placements & Corporate Engagements
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Bridging academic excellence with corporate leadership. Enabling graduates across science, commerce, and arts to launch rewarding careers.
        </p>
      </div>

      {/* Recruiter Logos Banner */}
      <div className="clean-card p-6 space-y-4">
        <h3 className="text-sm font-bold text-navy uppercase tracking-wider text-center border-b border-slate-200 pb-2">
          Premier Recruiting Partners
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 pt-2">
          {RECRUITER_LOGOS.map((logo, idx) => (
            <img
              key={idx}
              src={logo}
              alt="Recruiter Logo"
              className="h-10 sm:h-12 object-contain"
            />
          ))}
        </div>
      </div>

      {/* Verified Placement Statistics Table */}
      <div className="clean-card p-6 sm:p-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-lg font-bold font-display text-navy">
              Annual Placement Summary (Last 4 Academic Cycles)
            </h3>
            <p className="text-xs text-slate-500">Source: Training & Placement Cell Institutional Records</p>
          </div>
          <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
            Verified Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm text-slate-700">
            <thead>
              <tr className="border-b border-slate-200 text-navy font-mono text-xs uppercase bg-slate-50">
                <th className="py-2.5 px-3">Academic Year</th>
                <th className="py-2.5 px-3">Total Offers</th>
                <th className="py-2.5 px-3">Highest Package</th>
                <th className="py-2.5 px-3">Average Package</th>
                <th className="py-2.5 px-3">Recruiting Drives</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {PLACEMENTS.map((stat, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="py-3 px-3 font-bold text-navy font-mono">{stat.year}</td>
                  <td className="py-3 px-3 font-mono font-bold text-navy">{stat.offers}+</td>
                  <td className="py-3 px-3 font-mono font-bold text-emerald-700">{stat.topPackage}</td>
                  <td className="py-3 px-3 font-mono text-slate-600">{stat.averagePackage}</td>
                  <td className="py-3 px-3 font-mono text-slate-600">{stat.participatingCompanies} Companies</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recruiter Roster Cards */}
      <div className="space-y-4">
        <h3 className="text-xl font-display font-bold text-navy text-center">
          Key Corporate Sector Partners
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {RECRUITERS.map((r, idx) => (
            <div key={idx} className="clean-card p-4 text-center space-y-2 flex flex-col items-center">
              <div className="w-12 h-12 rounded-xl bg-surface-alt border border-slate-200 p-1.5 flex items-center justify-center shadow-2xs">
                <CompanyLogo id={r.id} className="w-9 h-9" />
              </div>
              <span className="text-[10px] font-mono font-bold text-navy uppercase px-2 py-0.5 rounded bg-slate-100 inline-block">
                {r.tier}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-navy">{r.name}</h4>
              <p className="text-[11px] text-slate-500 font-mono">{r.sector}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Training Roadmap */}
      <div className="clean-card p-6 sm:p-8 space-y-4">
        <h3 className="text-lg font-bold font-display text-navy border-b border-slate-200 pb-2">
          Campus-to-Corporate Skill Roadmap
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {trainingModules.map((tm, idx) => (
            <div key={idx} className="p-4 rounded-lg bg-surface-alt border border-slate-200 space-y-1.5">
              <span className="text-xs font-mono font-bold text-gold-dark block">{tm.semester}</span>
              <h4 className="text-sm font-bold text-navy">{tm.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{tm.desc}</p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p className="text-slate-500 font-mono">
            Placement Office: placement@maduracollege.edu.in
          </p>
          <button
            onClick={() => alert("Placement Student Portal will open for final year registration.")}
            className="px-4 py-2 rounded bg-navy hover:bg-navy-light text-white text-xs font-bold flex items-center space-x-1.5"
          >
            <span>Final Year Student Placement Registration</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
