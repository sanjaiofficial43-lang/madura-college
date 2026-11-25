import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, Building2 } from 'lucide-react';
import { PageId } from '../types';
import { COLLEGE_INFO } from '../data/collegeData';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    subject: '',
    department: 'General Administration',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactData.name.trim() || !contactData.email.trim() || !contactData.message.trim()) {
      setError('Please fill in your Name, Email, and Message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase font-bold text-navy tracking-widest bg-navy-surface px-3 py-1 rounded border border-navy/20">
          Reach Out to Us
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">
          Contact & Campus Location
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Conveniently located at Vidya Nagar on T.P.K. Road, minutes away from Madurai Junction railway station and Periyar central bus terminus.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Col: Contact Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="clean-card p-6 space-y-4">
            <h3 className="text-lg font-bold font-display text-navy border-b border-slate-200 pb-2">
              Campus Headquarters
            </h3>

            <div className="space-y-3 text-xs sm:text-sm text-slate-600">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-navy shrink-0 mt-0.5" />
                <div>
                  <strong className="text-navy block font-mono text-xs uppercase">Postal Address:</strong>
                  <span>{COLLEGE_INFO.location}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-navy shrink-0 mt-0.5" />
                <div>
                  <strong className="text-navy block font-mono text-xs uppercase">Telephone Lines:</strong>
                  <span>{COLLEGE_INFO.phone}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-navy shrink-0 mt-0.5" />
                <div>
                  <strong className="text-navy block font-mono text-xs uppercase">General Enquiries:</strong>
                  <span>{COLLEGE_INFO.email}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-navy shrink-0 mt-0.5" />
                <div>
                  <strong className="text-navy block font-mono text-xs uppercase">Office Timings:</strong>
                  <span>Monday – Friday: 9:00 AM – 5:00 PM | Saturday: 9:00 AM – 1:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          <div className="clean-card p-6 space-y-3">
            <h4 className="text-sm font-bold text-navy flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-navy" />
              <span>Departmental Inboxes</span>
            </h4>
            <div className="space-y-2 text-xs font-mono text-slate-600">
              <div className="flex justify-between border-b border-slate-100 pb-1">
                <span>Principal Secretariat:</span>
                <span className="text-navy font-bold">principal@maduracollege.edu.in</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1">
                <span>Controller of Examinations:</span>
                <span className="text-navy font-bold">coe@maduracollege.edu.in</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1">
                <span>Admissions Cell:</span>
                <span className="text-navy font-bold">admissions@maduracollege.edu.in</span>
              </div>
              <div className="flex justify-between">
                <span>Central Library:</span>
                <span className="text-navy font-bold">library@maduracollege.edu.in</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Contact Form */}
        <div className="lg:col-span-7">
          <div className="clean-card p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-bold text-navy font-display">Message Dispatched!</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you for writing to The Madura College, {contactData.name}. Your communication has been dispatched to the designated office.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setContactData({ name: '', email: '', subject: '', department: 'General Administration', message: '' });
                  }}
                  className="px-5 py-2 rounded bg-navy text-white text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold font-display text-navy">
                    Official Communication Form
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Send queries regarding admissions, examinations, verifications, or collaborations.
                  </p>
                </div>

                {error && (
                  <div className="p-3 rounded bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Your Name *</label>
                    <input
                      type="text"
                      value={contactData.name}
                      onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                      placeholder="e.g. S. Ramanathan"
                      className="w-full px-3 py-2 rounded border border-slate-300 text-xs focus:outline-none focus:border-navy"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Your Email *</label>
                    <input
                      type="email"
                      value={contactData.email}
                      onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                      placeholder="e.g. raman@example.com"
                      className="w-full px-3 py-2 rounded border border-slate-300 text-xs focus:outline-none focus:border-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Department / Office</label>
                    <select
                      value={contactData.department}
                      onChange={(e) => setContactData({ ...contactData, department: e.target.value })}
                      className="w-full px-3 py-2 rounded border border-slate-300 text-xs focus:outline-none focus:border-navy bg-white"
                    >
                      <option value="General Administration">General Administration</option>
                      <option value="Admissions Desk">Admissions Desk</option>
                      <option value="Controller of Examinations (COE)">Controller of Examinations (COE)</option>
                      <option value="Placement & Training Cell">Placement & Training Cell</option>
                      <option value="Research & Ph.D. Cell">Research & Ph.D. Cell</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Subject</label>
                    <input
                      type="text"
                      value={contactData.subject}
                      onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
                      placeholder="Brief subject"
                      className="w-full px-3 py-2 rounded border border-slate-300 text-xs focus:outline-none focus:border-navy"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Your Message *</label>
                  <textarea
                    rows={4}
                    value={contactData.message}
                    onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                    placeholder="Provide details regarding your communication..."
                    className="w-full px-3 py-2 rounded border border-slate-300 text-xs focus:outline-none focus:border-navy"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded bg-navy hover:bg-navy-light text-white text-xs font-bold flex items-center justify-center space-x-2 transition-all shadow"
                >
                  <Send className="w-4 h-4 text-gold" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
