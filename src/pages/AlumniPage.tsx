import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { PageId } from '../types';
import { NOTABLE_ALUMNI } from '../data/collegeData';

interface AlumniPageProps {
  onNavigate: (page: PageId) => void;
}

export const AlumniPage: React.FC<AlumniPageProps> = ({ onNavigate: _onNavigate }) => {
  const [alumniForm, setAlumniForm] = useState({
    name: '',
    batchYear: '',
    degree: 'B.Sc. Physics',
    currentOrg: '',
    designation: '',
    email: '',
    phone: '',
    city: ''
  });
  const [registered, setRegistered] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alumniForm.name || !alumniForm.email || !alumniForm.batchYear) {
      alert("Please fill your Name, Batch Year, and Email.");
      return;
    }
    setRegistered(true);
  };

  return (
    <div className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 font-sans">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-block text-xs font-sans tracking-wider text-navy uppercase font-bold px-3.5 py-1.5 rounded-full bg-navy-surface border border-navy/20">
          Registered Under Societies Act 1860 (Reg. 2/1945)
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-navy tracking-tight leading-tight">
          The Madura College Alumni Association
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
          Founded in January 1945 as the Madura College Old Boys' Association, connecting over eight decades of graduates across India and across the globe.
        </p>
      </div>

      {/* Hall of Fame - Notable Alumni */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <span className="text-xs font-sans text-gold-dark uppercase tracking-widest font-bold block">
            Hall of Eminence
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-bold text-navy">
            Distinguished Alumni & Benefactors
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {NOTABLE_ALUMNI.map((alumnus, idx) => (
            <div key={idx} className="clean-card p-6 flex flex-col justify-between group">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-navy text-gold border border-navy-light flex items-center justify-center font-sans font-extrabold text-xl shadow-sm">
                  {alumnus.name[0]}
                </div>
                <div>
                  <span className="inline-block text-[11px] font-sans font-semibold px-2.5 py-0.5 rounded bg-navy-surface text-navy border border-navy/15">
                    {alumnus.domain}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-navy mt-2.5 group-hover:text-gold-dark transition-colors leading-snug">
                    {alumnus.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-600 mt-0.5">{alumnus.years}</p>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed pt-1">
                  {alumnus.achievement}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Registration & Reconnect Form */}
      <div className="clean-card p-6 sm:p-10 md:p-12 border-t-4 border-t-navy shadow-lg space-y-6 max-w-3xl mx-auto">
        <div className="text-center space-y-2">
          <span className="text-xs font-sans text-gold-dark uppercase tracking-widest font-bold block">
            Lifelong Bond
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold font-sans text-navy">
            Register on the Global Alumni Directory
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            Re-engage with your alma mater, mentor current students, participate in reunions, and contribute to endowment scholarships.
          </p>
        </div>

        {registered ? (
          <div className="p-8 text-center space-y-3 bg-emerald-50 border border-emerald-200 rounded-2xl">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h4 className="text-xl font-bold text-navy">Registration Received!</h4>
            <p className="text-sm text-slate-700">
              Welcome back to The Madura College Alumni network, <strong className="text-navy">{alumniForm.name}</strong>. You will receive our quarterly newsletter and invitation to the Annual Alumni Meet.
            </p>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs sm:text-sm font-sans font-semibold text-navy block mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={alumniForm.name}
                  onChange={(e) => setAlumniForm({ ...alumniForm, name: e.target.value })}
                  placeholder="Your Full Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
                />
              </div>
              <div>
                <label className="text-xs sm:text-sm font-sans font-semibold text-navy block mb-1.5">
                  Batch / Passing Year *
                </label>
                <input
                  type="text"
                  value={alumniForm.batchYear}
                  onChange={(e) => setAlumniForm({ ...alumniForm, batchYear: e.target.value })}
                  placeholder="e.g. 1998, 2015"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs sm:text-sm font-sans font-semibold text-navy block mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={alumniForm.email}
                  onChange={(e) => setAlumniForm({ ...alumniForm, email: e.target.value })}
                  placeholder="email@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
                />
              </div>
              <div>
                <label className="text-xs sm:text-sm font-sans font-semibold text-navy block mb-1.5">
                  Current Organization / Designation
                </label>
                <input
                  type="text"
                  value={alumniForm.currentOrg}
                  onChange={(e) => setAlumniForm({ ...alumniForm, currentOrg: e.target.value })}
                  placeholder="e.g. Senior VP, Infosys"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-navy hover:bg-navy-light text-white text-sm font-bold flex items-center justify-center space-x-2 transition-all shadow-md"
            >
              <Send className="w-4 h-4 text-gold" />
              <span>Submit Alumni Registration</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
