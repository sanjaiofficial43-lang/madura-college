import React from 'react';
import { X, ExternalLink, GraduationCap, CreditCard, BookOpen, Users, FileText, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PageId } from '../types';

interface PortalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export const PortalDrawer: React.FC<PortalDrawerProps> = ({ isOpen, onClose, onNavigate }) => {
  if (!isOpen) return null;

  const portals = [
    {
      title: "Controller of Examinations (COE)",
      desc: "Download Hall Tickets, Exam Timetables, Revaluation & Semester Results",
      icon: GraduationCap,
      color: "border-l-4 border-navy bg-navy-surface/40 hover:bg-navy-surface",
      action: () => {
        onClose();
        onNavigate('examination');
      },
      isInternal: true,
      tag: "Autonomous Gateway"
    },
    {
      title: "Online Fee Payment Gateway",
      desc: "Secure online payment for college tuition, autonomous exam fees, and lab dues",
      icon: CreditCard,
      color: "border-l-4 border-emerald-600 bg-emerald-50/50 hover:bg-emerald-50",
      externalUrl: "https://www.maduracollege.edu.in/",
      isInternal: false,
      tag: "Official External Gateway"
    },
    {
      title: "INFLIBNET N-LIST Digital Library",
      desc: "Access 6,000+ e-journals and 1,99,500+ e-books for registered students & faculty",
      icon: BookOpen,
      color: "border-l-4 border-indigo-600 bg-indigo-50/50 hover:bg-indigo-50",
      externalUrl: "https://nlist.inflibnet.ac.in/",
      isInternal: false,
      tag: "MHRD INFLIBNET Portal"
    },
    {
      title: "Madura College Alumni Association",
      desc: "Connect with global alumni network, mentorship register, and reunion portals",
      icon: Users,
      color: "border-l-4 border-gold bg-gold-light/50 hover:bg-gold-light",
      action: () => {
        onClose();
        onNavigate('alumni');
      },
      isInternal: true,
      tag: "Old Boys' Association (Reg. 1945)"
    },
    {
      title: "Madurai Kamaraj University (MKU)",
      desc: "Parent affiliating university portal for degree convocations & statutes",
      icon: FileText,
      color: "border-l-4 border-rose-600 bg-rose-50/50 hover:bg-rose-50",
      externalUrl: "https://mkuniversity.ac.in/",
      isInternal: false,
      tag: "Affiliating University"
    },
    {
      title: "National Academic Depository (DigiLocker / NAD)",
      desc: "Verify digitized academic credentials, degree awards, and mark certificates",
      icon: ShieldCheck,
      color: "border-l-4 border-blue-600 bg-blue-50/50 hover:bg-blue-50",
      externalUrl: "https://nad.digilocker.gov.in/",
      isInternal: false,
      tag: "Govt. of India NAD"
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-navy-dark/60 backdrop-blur-sm flex justify-end">
      <div 
        className="w-full max-w-md bg-white border-l border-slate-200 h-full p-6 flex flex-col justify-between shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-250"
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-slate-200">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-navy text-gold">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-navy font-display">Student & Scholar Hub</h2>
                <p className="text-xs text-slate-500">Official college gateways & external portals</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {portals.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg border border-slate-200 ${item.color} transition-all cursor-pointer group`}
                onClick={() => {
                  if (item.isInternal && item.action) {
                    item.action();
                  } else if (item.externalUrl) {
                    window.open(item.externalUrl, '_blank', 'noopener,noreferrer');
                  }
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <item.icon className="w-4 h-4 text-navy" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-600 font-bold bg-white px-2 py-0.5 rounded border border-slate-200">
                      {item.tag}
                    </span>
                  </div>
                  {item.isInternal ? (
                    <span className="text-xs text-slate-500 group-hover:text-navy flex items-center space-x-1 font-semibold">
                      <span>Open</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-navy" />
                    </span>
                  ) : (
                    <span className="text-xs text-slate-500 group-hover:text-navy flex items-center space-x-1 font-semibold">
                      <span>Official Link</span>
                      <ExternalLink className="w-3.5 h-3.5 text-navy" />
                    </span>
                  )}
                </div>
                <h4 className="mt-2 text-sm font-bold text-navy group-hover:text-navy-light transition-colors">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-slate-200 text-xs text-slate-500">
          <p className="flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>External portals connect directly to their verified destinations.</span>
          </p>
        </div>
      </div>
    </div>
  );
};
