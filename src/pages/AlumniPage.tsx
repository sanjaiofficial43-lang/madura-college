import React, { useState } from 'react';
import { Users, Award, Heart, CheckCircle2, Send, ExternalLink, Globe } from 'lucide-react';
import { PageId } from '../types';
import { NOTABLE_ALUMNI } from '../data/collegeData';

interface AlumniPageProps {
  onNavigate: (page: PageId) => void;
}

export const AlumniPage: React.FC<AlumniPageProps> = ({ onNavigate }) => {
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
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono tracking-widest text-neoncyan uppercase font-bold px-3 py-1 rounded-full bg-electric/15 border border-electric/30">
          Registered Under Societies Act 1860 (Reg. 2/1945)
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-white">
          The Madura College Alumni Association
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Founded in January 1945 as the Madura College Old Boys' Association, connecting over eight decades of graduates across India and across the globe.
        </p>
      </div>

      {/* Hall of Fame - Notable Alumni */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono text-neoncyan uppercase tracking-widest font-bold">
            Hall of Eminence
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">
            Distinguished Alumni & Benefactors
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {NOTABLE_ALUMNI.map((alumnus, idx) => (
            <div key={idx} className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/10 flex flex-col justify-between group">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-electric/20 text-neoncyan border border-electric/30 flex items-center justify-center font-display font-bold text-lg">
                  {alumnus.name[0]}
                </div>
                <div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-neoncyan border border-white/10">
                    {alumnus.domain}
                  </span>
                  <h3 className="text-base font-bold text-white mt-2 group-hover:text-neoncyan transition-colors">
                    {alumnus.name}
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">{alumnus.years}</p>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pt-1">
                  {alumnus.achievement}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Registration & Reconnect Form */}
      <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-electric/40 shadow-2xl space-y-6 max-w-3xl mx-auto">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono text-neoncyan uppercase font-bold">
            Lifelong Bond
          </span>
          <h3 className="text-2xl font-bold font-display text-white">
            Register on the Global Alumni Directory
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Re-engage with your alma mater, mentor current students, participate in reunions, and contribute to endowment scholarships.
          </p>
        </div>

        {registered ? (
          <div className="p-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="text-xl font-bold text-white">Registration Received!</h4>
            <p className="text-xs text-slate-300">
              Welcome back to The Madura College Alumni network, {alumniForm.name}. You will receive our quarterly newsletter and invitation to the Annual Alumni Meet.
            </p>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono text-slate-300 block mb-1">Full Name *</label>
                <input
                  type="text"
                  value={alumniForm.name}
                  onChange={(e) => setAlumniForm({ ...alumniForm, name: e.target.value })}
                  placeholder="Your Full Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-neoncyan"
                />
              </div>
              <div>
                <label className="text-xs font-mono text-slate-300 block mb-1">Batch / Passing Year *</label>
                <input
                  type="text"
                  value={alumniForm.batchYear}
                  onChange={(e) => setAlumniForm({ ...alumniForm, batchYear: e.target.value })}
                  placeholder="e.g. 1998, 2015"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-neoncyan font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono text-slate-300 block mb-1">Email Address *</label>
                <input
                  type="email"
                  value={alumniForm.email}
                  onChange={(e) => setAlumniForm({ ...alumniForm, email: e.target.value })}
                  placeholder="email@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-neoncyan"
                />
              </div>
              <div>
                <label className="text-xs font-mono text-slate-300 block mb-1">Current Organization / Designation</label>
                <input
                  type="text"
                  value={alumniForm.currentOrg}
                  onChange={(e) => setAlumniForm({ ...alumniForm, currentOrg: e.target.value })}
                  placeholder="e.g. Senior VP, Infosys"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-neoncyan"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-electric hover:bg-electric-hover text-white text-xs sm:text-sm font-semibold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-electric/25"
            >
              <Send className="w-4 h-4" />
              <span>Submit Alumni Registration</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
