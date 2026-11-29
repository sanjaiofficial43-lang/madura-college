import React from 'react';
import { ShieldAlert, HeartHandshake, Users, FileText } from 'lucide-react';
import { PageId } from '../types';

interface StudentSupportPageProps {
  onNavigate: (page: PageId) => void;
}

export const StudentSupportPage: React.FC<StudentSupportPageProps> = ({ onNavigate: _onNavigate }) => {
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
    <div className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 font-sans">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-block text-xs font-sans tracking-wider text-navy uppercase font-bold px-3.5 py-1.5 rounded-full bg-navy-surface border border-navy/20">
          Welfare & Safeguarding
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-navy tracking-tight">
          Student Support, Welfare & Grievance Cells
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          The Madura College is committed to ensuring a secure, supportive, equitable, and nurturing academic sanctuary for every student.
        </p>
      </div>

      {/* Support Cells Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {supportCells.map((cell, idx) => (
          <div key={idx} className="clean-card p-6 sm:p-8 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-12 h-12 rounded-xl bg-navy text-gold flex items-center justify-center shadow-sm">
                  <cell.icon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-sans px-3 py-1 rounded-full bg-navy-surface text-navy border border-navy/15 uppercase font-bold">
                  {cell.tag}
                </span>
              </div>

              <h3 className="text-xl font-bold font-sans text-navy">{cell.title}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{cell.desc}</p>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200 text-xs sm:text-sm font-medium text-navy">
              <p>{cell.contact}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Scholarships Section */}
      <div className="clean-card p-6 sm:p-10 space-y-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-sans text-gold-dark uppercase tracking-widest font-bold block">
            Financial Aid & Scholarships
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-bold text-navy">
            Government & Institutional Endowments
          </h2>
          <p className="text-sm text-slate-700">
            Hundreds of scholarships are disbursed annually to ensure that financial hardship never hinders academic excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="font-bold text-navy">TN Govt. Post-Matric Scholarship</h4>
            <p className="text-slate-700">Tuition waiver and maintenance allowance for SC, ST, and SCC students.</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="font-bold text-navy">BC / MBC / DNC Welfare Scholarships</h4>
            <p className="text-slate-700">State financial support for backward classes and denotified communities.</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="font-bold text-navy">Madura College Alumni Endowments</h4>
            <p className="text-slate-700">Merit-cum-means financial aid sponsored by the Alumni Association (Reg. 1945).</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="font-bold text-navy">Moovalur Ramamirtham Ammaiyar Scheme</h4>
            <p className="text-slate-700">₹1,000 monthly financial aid for girl students from government schools.</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="font-bold text-navy">Central Sector National Merit</h4>
            <p className="text-slate-700">MHRD merit scholarships for high-percentile students in Higher Secondary exams.</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="font-bold text-navy">Sports & NCC Special Concessions</h4>
            <p className="text-slate-700">Hostel concessions and fee assistance for university and national athletes.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
