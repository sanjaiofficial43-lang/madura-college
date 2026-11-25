import React from 'react';
import { Shield, Users, Building, FileCheck, CheckCircle2, ChevronRight, Mail, Phone } from 'lucide-react';
import { PageId } from '../types';
import { LEADERSHIP } from '../data/collegeData';

interface AdministrationPageProps {
  onNavigate: (page: PageId) => void;
}

export const AdministrationPage: React.FC<AdministrationPageProps> = ({ onNavigate }) => {
  const statutoryCommittees = [
    {
      name: "The Governing Body",
      desc: "Apex policy-making body under UGC Autonomous guidelines comprising representatives from UGC, State Government, University, Management and Faculty."
    },
    {
      name: "Academic Council",
      desc: "Approves all academic curricula, examination syllabi, academic regulations, and degree conferment recommendations."
    },
    {
      name: "Finance Committee",
      desc: "Oversees financial allocations, UGC autonomous grant disbursements, state aided funds, and institutional audit compliance."
    },
    {
      name: "Internal Quality Assurance Cell (IQAC)",
      desc: "Continuously benchmarks academic standards, faculty development, research metrics, and NAAC accreditation compliance."
    },
    {
      name: "Board of Studies (22 Departments)",
      desc: "Departmental academic bodies consisting of subject experts, alumni, and industry leaders designing courses under CBCS."
    }
  ];

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase font-bold text-navy tracking-widest bg-navy-surface px-3 py-1 rounded border border-navy/20">
          Governance & Administrative Architecture
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">
          Administration & Board of Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          The Madura College is administered by The Madura College Board, a distinguished registered body established by leading citizens of Madurai in 1905.
        </p>
      </div>

      {/* Principal's Desk & Official Leadership (Dedicated Column) */}
      <div className="clean-card p-6 sm:p-10 border-2 border-slate-200 bg-white shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 text-center lg:text-left space-y-3.5">
            <div className="w-48 h-56 sm:w-52 sm:h-60 mx-auto lg:mx-0 rounded-2xl overflow-hidden shadow-lg border-4 border-slate-100">
              <img 
                src={LEADERSHIP.principal.image} 
                alt={LEADERSHIP.principal.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-crimson px-2.5 py-1 rounded bg-red-50 border border-red-200 inline-block mb-1">
                Head of the Institution
              </span>
              <h2 className="text-2xl font-display font-extrabold text-navy">
                {LEADERSHIP.principal.name}
              </h2>
              <p className="text-xs font-mono font-bold text-gold-dark mt-0.5">
                {LEADERSHIP.principal.qualification}
              </p>
              <p className="text-xs text-slate-700 font-semibold mt-0.5">
                Principal, The Madura College (Autonomous)
              </p>
            </div>
            <div className="pt-2 text-xs font-mono text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2 text-left">
              <a 
                href="mailto:principal@maduracollege.edu.in" 
                className="flex items-center space-x-2 text-slate-700 hover:text-navy active:text-navy font-medium p-1 rounded hover:bg-slate-100 transition-colors"
                title="Send official email"
              >
                <Mail className="w-4 h-4 text-navy shrink-0" />
                <span className="truncate">principal@maduracollege.edu.in</span>
              </a>
              <a 
                href="tel:+914522672049" 
                className="flex items-center space-x-2 text-slate-700 hover:text-navy active:text-navy font-medium p-1 rounded hover:bg-slate-100 transition-colors"
                title="Tap to call Principal's Office"
              >
                <Phone className="w-4 h-4 text-navy shrink-0" />
                <span>+91 452 2672049 / 2672050</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="h-0.5 w-6 bg-gold inline-block"></span>
              <span className="text-xs font-mono uppercase font-bold text-navy tracking-wider">
                Principal's Message
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-navy leading-tight">
              Welcome to The Madura College (Autonomous)
            </h3>
            <blockquote className="text-sm sm:text-base text-slate-800 italic border-l-4 border-gold pl-4 py-2 leading-relaxed bg-amber-50/60 rounded-r border-t border-r border-b border-amber-200/50">
              "{LEADERSHIP.principal.message}"
            </blockquote>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              As a pioneer autonomous institution conferred autonomy by UGC in 1978 and re-accredited with 'A' Grade (4th Cycle) by NAAC, The Madura College balances its deep historical roots with contemporary interdisciplinary research, modern pedagogy, and inclusive access for thousands of rural scholars across South Tamil Nadu.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Dr. A. Xavier leads the academic and administrative machinery of The Madura College, overseeing continuous curriculum reform, state-of-the-art laboratory expansion, faculty development, and the welfare of over 6,500 students across 22 departments.
            </p>
          </div>
        </div>
      </div>

      {/* Board of Management Gallery (Real Photos) */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 pb-3">
          <div>
            <div className="flex items-center space-x-2">
              <span className="h-0.5 w-6 bg-gold inline-block"></span>
              <span className="text-xs font-mono uppercase font-bold text-navy tracking-wider">
                The Madura College Board
              </span>
            </div>
            <h2 className="text-2xl font-display font-extrabold text-navy mt-1">
              Members of the Management Board
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500">
            Regd. Under Indian Companies Act (1905)
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {LEADERSHIP.boardMembers.map((member, idx) => (
            <div key={idx} className="clean-card p-3 text-center flex flex-col justify-between group">
              <div>
                <div className="w-full h-40 overflow-hidden rounded-lg bg-slate-100 mb-2">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://www.maduracollege.edu.in/images/newlogo.png";
                    }}
                  />
                </div>
                <h4 className="text-xs font-bold text-navy leading-snug line-clamp-2">
                  {member.name}
                </h4>
              </div>
              <p className="text-[10px] font-mono font-semibold text-gold-dark mt-1 uppercase">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Statutory Bodies Grid */}
      <div className="space-y-6">
        <div className="text-center max-w-xl mx-auto">
          <h3 className="text-xl font-display font-bold text-navy">
            Statutory Bodies & Committees
          </h3>
          <p className="text-xs text-slate-500">
            Operating under UGC Autonomous mandates to govern academic and financial policies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {statutoryCommittees.map((sc, i) => (
            <div key={i} className="clean-card p-5 space-y-2">
              <h4 className="text-sm font-bold text-navy">{sc.name}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{sc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
