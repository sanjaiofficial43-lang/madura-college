import React, { useState } from 'react';
import { 
  FileDown, CheckCircle2, AlertCircle, HelpCircle, Send, 
  GraduationCap, Calendar, Phone, Mail, ChevronDown, Sparkles 
} from 'lucide-react';
import { PageId } from '../types';
import { FAQS, PROSPECTUS_LINKS } from '../data/collegeData';

interface AdmissionsPageProps {
  onNavigate: (page: PageId) => void;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    programmeLevel: 'UG',
    preferredCourse: 'B.Sc. Physics',
    previousMarks: '',
    stream: 'Aided',
    query: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setFormError('Please fill in your Full Name, Email, and Phone Number.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase font-bold text-navy tracking-widest bg-navy-surface px-3 py-1 rounded border border-navy/20">
          Admissions Academic Year 2026-2027
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">
          Admissions at The Madura College (Autonomous)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Affordable, merit-driven, and government reservation compliant admissions for Undergraduate, Postgraduate, and Doctoral research disciplines.
        </p>

        {/* Prospectus Downloads */}
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <a
            href={PROSPECTUS_LINKS.ug}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded bg-navy hover:bg-navy-light text-white text-xs font-bold flex items-center space-x-2 transition-all shadow"
          >
            <FileDown className="w-4 h-4 text-gold" />
            <span>Download UG Prospectus (Official PDF)</span>
          </a>
          <a
            href={PROSPECTUS_LINKS.pg}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded bg-white hover:bg-slate-50 text-navy text-xs font-bold border border-slate-300 flex items-center space-x-2 transition-all shadow-sm"
          >
            <FileDown className="w-4 h-4 text-navy" />
            <span>Download PG Prospectus (Official PDF)</span>
          </a>
        </div>
      </div>

      {/* Main Grid: Guidelines & Interactive Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Guidelines Left Col */}
        <div className="lg:col-span-5 space-y-6">
          <div className="clean-card p-6 space-y-4">
            <h3 className="text-lg font-bold font-display text-navy border-b border-slate-200 pb-2">
              Admission Guidelines & Eligibility
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>UG Eligibility:</strong> Higher Secondary Course (10+2 / CBSE / ISC) pass with relevant subject clusters.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>PG Eligibility:</strong> Relevant bachelor's degree under 10+2+3 pattern from MKU or recognized university with min 50-55% aggregate.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Reservation Norms:</strong> Strict adherence to Tamil Nadu Government reservation policy (OC, BC, BCM, MBC/DNC, SC, SCA, ST).</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Ph.D. Eligibility:</strong> Master's degree + MKU Common Entrance Test / UGC-CSIR NET / GATE score.</span>
              </li>
            </ul>

            <div className="pt-3 border-t border-slate-200 text-xs text-slate-500 space-y-1.5 font-mono">
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-navy" />
                <span>Admissions Desk: +91 452 2672049</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-navy" />
                <span>admissions@maduracollege.edu.in</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Form Right Col */}
        <div className="lg:col-span-7">
          <div className="clean-card p-6 sm:p-8">
            {formSubmitted ? (
              <div className="py-10 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-navy font-display">
                  Enquiry Submitted Successfully!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong className="text-navy">{formData.fullName}</strong>. Your enquiry for <strong className="text-gold-dark">{formData.preferredCourse}</strong> has been received. Our counseling team will contact you at {formData.email}.
                </p>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({
                      fullName: '',
                      email: '',
                      phone: '',
                      programmeLevel: 'UG',
                      preferredCourse: 'B.Sc. Physics',
                      previousMarks: '',
                      stream: 'Aided',
                      query: ''
                    });
                  }}
                  className="px-5 py-2 rounded bg-navy text-white text-xs font-semibold"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold font-display text-navy">
                    Online Admission Enquiry & Counseling Form
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Register your details to receive merit cutoff lists, prospectus, and fee schedules.
                  </p>
                </div>

                {formError && (
                  <div className="p-3 rounded bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. S. Ramanathan"
                      className="w-full px-3 py-2 rounded border border-slate-300 text-slate-800 text-xs focus:outline-none focus:border-navy"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. raman@example.com"
                      className="w-full px-3 py-2 rounded border border-slate-300 text-slate-800 text-xs focus:outline-none focus:border-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3 py-2 rounded border border-slate-300 text-slate-800 text-xs focus:outline-none focus:border-navy"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Degree Level</label>
                    <select
                      value={formData.programmeLevel}
                      onChange={(e) => setFormData({ ...formData, programmeLevel: e.target.value })}
                      className="w-full px-3 py-2 rounded border border-slate-300 text-slate-800 text-xs focus:outline-none focus:border-navy bg-white"
                    >
                      <option value="UG">Undergraduate (UG)</option>
                      <option value="PG">Postgraduate (PG)</option>
                      <option value="Ph.D.">Doctoral Research (Ph.D.)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Preferred Programme</label>
                    <select
                      value={formData.preferredCourse}
                      onChange={(e) => setFormData({ ...formData, preferredCourse: e.target.value })}
                      className="w-full px-3 py-2 rounded border border-slate-300 text-slate-800 text-xs focus:outline-none focus:border-navy bg-white"
                    >
                      <option value="B.Sc. Physics">B.Sc. Physics</option>
                      <option value="B.Sc. Chemistry">B.Sc. Chemistry</option>
                      <option value="B.Sc. Mathematics">B.Sc. Mathematics</option>
                      <option value="B.Sc. Computer Science">B.Sc. Computer Science</option>
                      <option value="B.Com (General)">B.Com (General)</option>
                      <option value="B.Com (Computer Applications)">B.Com (Computer Applications)</option>
                      <option value="B.A. English Literature">B.A. English Literature</option>
                      <option value="B.A. Economics">B.A. Economics</option>
                      <option value="M.Sc. Physics">M.Sc. Physics</option>
                      <option value="M.Sc. Computer Science">M.Sc. Computer Science</option>
                      <option value="M.Com">M.Com</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Stream</label>
                    <select
                      value={formData.stream}
                      onChange={(e) => setFormData({ ...formData, stream: e.target.value })}
                      className="w-full px-3 py-2 rounded border border-slate-300 text-slate-800 text-xs focus:outline-none focus:border-navy bg-white"
                    >
                      <option value="Aided">Regular / Aided</option>
                      <option value="Self-Finance">Self-Financing</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Higher Secondary Marks / Cutoff</label>
                  <input
                    type="text"
                    value={formData.previousMarks}
                    onChange={(e) => setFormData({ ...formData, previousMarks: e.target.value })}
                    placeholder="e.g. 540/600 (90%)"
                    className="w-full px-3 py-2 rounded border border-slate-300 text-slate-800 text-xs focus:outline-none focus:border-navy"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded bg-navy hover:bg-navy-light text-white text-xs font-bold flex items-center justify-center space-x-2 transition-all shadow"
                  >
                    <Send className="w-4 h-4 text-gold" />
                    <span>Submit Admission Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="clean-card p-6 sm:p-8 space-y-4">
        <h3 className="text-xl font-bold font-display text-navy text-center">
          Frequently Asked Questions (Admissions & Academic)
        </h3>
        <div className="max-w-3xl mx-auto space-y-2.5">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-lg border border-slate-200 cursor-pointer bg-white"
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-navy">{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-gold-dark transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </div>
              {openFaq === idx && (
                <p className="mt-2 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-2">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
