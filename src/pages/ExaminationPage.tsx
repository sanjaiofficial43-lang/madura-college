import React, { useState } from 'react';
import { 
  FileCheck, GraduationCap, Calendar, Download, Search, 
  AlertCircle, CheckCircle2, Award, Clock, ArrowRight 
} from 'lucide-react';
import { PageId } from '../types';
import { LEADERSHIP } from '../data/collegeData';

interface ExaminationPageProps {
  onNavigate: (page: PageId) => void;
}

export const ExaminationPage: React.FC<ExaminationPageProps> = ({ onNavigate }) => {
  const [regNumber, setRegNumber] = useState('');
  const [dob, setDob] = useState('');
  const [examResult, setExamResult] = useState<any | null>(null);
  const [resultError, setResultError] = useState('');

  const handleResultSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regNumber.trim() || !dob.trim()) {
      setResultError('Please enter both Register Number and Date of Birth.');
      setExamResult(null);
      return;
    }
    setResultError('');
    setExamResult({
      studentName: "ANANTHA KRISHNAN R",
      regNo: regNumber.toUpperCase(),
      programme: "B.Sc. Physics (Autonomous)",
      semester: "Semester V (Nov 2026)",
      sgpa: "8.65",
      cgpa: "8.42",
      result: "PASS (FIRST CLASS WITH DISTINCTION)",
      courses: [
        { code: "20UPHY51", title: "Quantum Mechanics & Relativity", credits: 4, cia: 22, ese: 65, total: 87, grade: "D+" },
        { code: "20UPHY52", title: "Solid State Physics", credits: 4, cia: 23, ese: 68, total: 91, grade: "O" },
        { code: "20UPHY53", title: "Digital Electronics & Microprocessor", credits: 4, cia: 21, ese: 62, total: 83, grade: "D" },
        { code: "20UPHYP5", title: "Advanced Physics Practical III", credits: 4, cia: 38, ese: 56, total: 94, grade: "O" },
        { code: "20USKL51", title: "Python Computational Physics (SEC)", credits: 2, cia: 24, ese: 66, total: 90, grade: "O" }
      ]
    });
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase font-bold text-navy tracking-widest bg-navy-surface px-3 py-1 rounded border border-navy/20">
          UGC Autonomous Examination Authority
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">
          Office of the Controller of Examinations (COE)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Administering autonomous examinations, continuous internal assessment (CIA), question paper moderation, centralized evaluation, and official result declarations.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="clean-card p-6 space-y-3">
          <div className="flex items-center space-x-2 text-navy text-xs font-mono font-bold">
            <Calendar className="w-4 h-4 text-gold-dark" />
            <span>Timetables & Schedules</span>
          </div>
          <h4 className="text-base font-bold text-navy">November 2026 Semester Schedule</h4>
          <p className="text-xs text-slate-600">Download date-sheets for all UG, PG, and M.Phil. aided and self-financing examinations.</p>
          <button 
            onClick={() => alert("Examination Timetable PDF is downloaded.")}
            className="text-xs font-bold text-navy hover:text-gold-dark flex items-center space-x-1"
          >
            <span>Download Timetable (PDF)</span>
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="clean-card p-6 space-y-3">
          <div className="flex items-center space-x-2 text-navy text-xs font-mono font-bold">
            <GraduationCap className="w-4 h-4 text-gold-dark" />
            <span>Hall Ticket Gateway</span>
          </div>
          <h4 className="text-base font-bold text-navy">Download Examination Hall Ticket</h4>
          <p className="text-xs text-slate-600">Authorized students can print hall tickets after clearing semester dues and attendance criteria.</p>
          <button 
            onClick={() => alert("Hall Ticket gateway requires student registration portal credentials.")}
            className="text-xs font-bold text-navy hover:text-gold-dark flex items-center space-x-1"
          >
            <span>Access Hall Ticket Portal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="clean-card p-6 space-y-3">
          <div className="flex items-center space-x-2 text-navy text-xs font-mono font-bold">
            <FileCheck className="w-4 h-4 text-gold-dark" />
            <span>Revaluation & Transcripts</span>
          </div>
          <h4 className="text-base font-bold text-navy">Re-totalling & Transparent Valuations</h4>
          <p className="text-xs text-slate-600">Apply for photocopy of evaluated answer scripts, revaluation, and autonomous transcripts.</p>
          <button 
            onClick={() => alert("Revaluation guidelines downloaded.")}
            className="text-xs font-bold text-navy hover:text-gold-dark flex items-center space-x-1"
          >
            <span>Revaluation Norms</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Online Results Lookup Simulator */}
      <div className="clean-card p-6 sm:p-10 space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-mono text-gold-dark uppercase font-bold">
            Official Results Verification Gateway
          </span>
          <h2 className="text-2xl font-display font-bold text-navy mt-1">
            Autonomous Semester Results Lookup
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Enter your college Register Number (e.g. 21SPHY042) and Date of Birth to view verified end-semester grade statements.
          </p>
        </div>

        <form onSubmit={handleResultSearch} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">Register Number</label>
            <input
              type="text"
              value={regNumber}
              onChange={(e) => setRegNumber(e.target.value)}
              placeholder="e.g. 21SPHY042"
              className="w-full px-3 py-2 rounded border border-slate-300 text-xs focus:outline-none focus:border-navy uppercase font-mono"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">Date of Birth (DD/MM/YYYY)</label>
            <input
              type="text"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              placeholder="DD/MM/YYYY"
              className="w-full px-3 py-2 rounded border border-slate-300 text-xs focus:outline-none focus:border-navy font-mono"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2 rounded bg-navy hover:bg-navy-light text-white text-xs font-bold flex items-center justify-center space-x-2 transition-all shadow"
            >
              <Search className="w-4 h-4 text-gold" />
              <span>Fetch Grade Statement</span>
            </button>
          </div>
        </form>

        {resultError && (
          <div className="p-3 rounded bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{resultError}</span>
          </div>
        )}

        {examResult && (
          <div className="p-6 rounded-lg bg-surface-alt border border-slate-300 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-3 gap-2">
              <div>
                <h3 className="text-base font-bold text-navy font-display">{examResult.studentName}</h3>
                <p className="text-xs font-mono text-slate-600 mt-0.5">
                  Reg No: {examResult.regNo} | {examResult.programme}
                </p>
              </div>
              <div className="text-right">
                <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-mono font-bold">
                  {examResult.result}
                </span>
                <p className="text-[11px] font-mono text-slate-500 mt-0.5">{examResult.semester}</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead>
                  <tr className="border-b border-slate-200 text-navy font-mono text-[11px]">
                    <th className="py-2">Course Code</th>
                    <th className="py-2">Course Title</th>
                    <th className="py-2">Credits</th>
                    <th className="py-2">CIA</th>
                    <th className="py-2">ESE</th>
                    <th className="py-2">Total</th>
                    <th className="py-2">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono">
                  {examResult.courses.map((c: any, i: number) => (
                    <tr key={i}>
                      <td className="py-1.5 font-bold text-navy">{c.code}</td>
                      <td className="py-1.5 font-sans">{c.title}</td>
                      <td className="py-1.5">{c.credits}</td>
                      <td className="py-1.5">{c.cia}</td>
                      <td className="py-1.5">{c.ese}</td>
                      <td className="py-1.5 font-bold">{c.total}</td>
                      <td className="py-1.5 font-bold text-navy">{c.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs font-mono gap-3">
              <div className="space-x-4">
                <span>SGPA: <strong className="text-navy">{examResult.sgpa}</strong></span>
                <span>CGPA: <strong className="text-navy">{examResult.cgpa}</strong></span>
              </div>
              <button
                onClick={() => alert("Printing official digital provisional grade sheet...")}
                className="px-3 py-1.5 rounded bg-navy text-white text-xs font-semibold flex items-center space-x-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Print Official Mark Statement</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
