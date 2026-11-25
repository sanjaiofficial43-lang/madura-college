import React from 'react';
import { ShieldAlert, HeartHandshake, Award, Users, Phone, Mail, CheckCircle2, FileText } from 'lucide-react';
import { PageId } from '../types';

interface StudentSupportPageProps {
  onNavigate: (page: PageId) => void;
}

export const StudentSupportPage: React.FC<StudentSupportPageProps> = ({ onNavigate }) => {
  const supportCells = [
    {
      title: "Anti-Ragging Committee & Squad",
      icon: ShieldAlert,
      tag: "Zero Tolerance Policy",
      desc: "Strictly adheres to UGC & Supreme Court regulations. Round-the-clock surveillance across campus, hostel, and sports grounds to guarantee a safe and respectful environment.",
      contact: "Toll-Free Helpline: 1800-180-5522 | antiragging@maduracollege.edu.in"
    },
    {
      title: "Internal Complaints Committee (ICC)",
      icon: Users,
      tag: "Gender Equity & Safety",
      desc: "Constitutional body providing a confidential, supportive mechanism for addressing any gender-based discrimination or harassment grievances in accordance with the POSH Act.",
      contact: "icc@maduracollege.edu.in"
    },
    {
      title: "SC / ST / OBC & Minority Cell",
      icon: HeartHandshake,
      tag: "Social Justice & Equality",
      desc: "Ensures equal opportunities, facilitates government welfare schemes, monitors reservation compliance, and provides dedicated academic remedial mentoring.",
      contact: "scstcell@maduracollege.edu.in"
    },
    {
      title: "Students' Grievance Redressal Cell",
      icon: FileText,
      tag: "Transparent Governance",
      desc: "Headed by senior faculty, students can submit academic, infrastructural, or examination grievances through an online grievance portal or physical suggestion boxes.",
      contact: "grievance@maduracollege.edu.in"
    }
  ];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono tracking-widest text-neoncyan uppercase font-bold px-3 py-1 rounded-full bg-electric/15 border border-electric/30">
          Welfare & Safeguarding
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-white">
          Student Support, Welfare & Grievance Cells
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          The Madura College is committed to ensuring a secure, supportive, equitable, and nurturing academic sanctuary for every student.
        </p>
      </div>

      {/* Support Cells Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {supportCells.map((cell, idx) => (
          <div key={idx} className="glass-panel rounded-3xl p-8 border border-electric/30 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-electric/20 text-neoncyan border border-electric/30 flex items-center justify-center">
                  <cell.icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 text-neoncyan border border-white/10 uppercase font-semibold">
                  {cell.tag}
                </span>
              </div>

              <h3 className="text-xl font-bold font-display text-white">{cell.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{cell.desc}</p>
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 text-xs font-mono text-slate-400">
              <p className="text-neoncyan">{cell.contact}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Scholarships Section */}
      <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-white/10 space-y-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-mono text-neoncyan uppercase tracking-wider font-bold">
            Financial Aid & Scholarships
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Government & Institutional Endowments
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Hundreds of scholarships are disbursed annually to ensure that financial hardship never hinders academic excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 text-xs text-slate-300">
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-1">
            <h4 className="font-bold text-white">TN Govt. Post-Matric Scholarship</h4>
            <p className="text-slate-400">Tuition waiver and maintenance allowance for SC, ST, and SCC students.</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-1">
            <h4 className="font-bold text-white">BC / MBC / DNC Welfare Scholarships</h4>
            <p className="text-slate-400">State financial support for backward classes and denotified communities.</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-1">
            <h4 className="font-bold text-white">Madura College Alumni Endowments</h4>
            <p className="text-slate-400">Merit-cum-means financial aid sponsored by the Alumni Association (Reg. 1945).</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-1">
            <h4 className="font-bold text-white">Moovalur Ramamirtham Ammaiyar Scheme</h4>
            <p className="text-slate-400">₹1,000 monthly financial aid for girl students from government schools.</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-1">
            <h4 className="font-bold text-white">Central Sector National Merit</h4>
            <p className="text-slate-400">MHRD merit scholarships for high-percentile students in Higher Secondary exams.</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-1">
            <h4 className="font-bold text-white">Sports & NCC Special Concessions</h4>
            <p className="text-slate-400">Hostel concessions and fee assistance for university and national athletes.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
