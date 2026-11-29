import React from 'react';
import { 
  MapPin, Phone, Mail, ExternalLink, Shield, GraduationCap, 
  Award, ChevronRight, Clock, ArrowUp
} from 'lucide-react';
import { PageId } from '../types';
import { COLLEGE_INFO } from '../data/collegeData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenPortals: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenPortals }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-dark text-slate-300 border-t-4 border-gold pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-700/60">
          {/* Col 1: Identity & Crest */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('home')}>
              <img 
                src={COLLEGE_INFO.logos.primary} 
                alt="The Madura College Emblem" 
                className="w-14 h-14 object-contain bg-white rounded-full p-1 shadow"
              />
              <div>
                <h3 className="font-display font-bold text-base text-white tracking-wide">
                  THE MADURA COLLEGE
                </h3>
                <p className="text-[11px] font-mono text-gold font-semibold">
                  AUTONOMOUS • ESTD. 1889
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-300">
              An Autonomous Institution affiliated to Madurai Kamaraj University. Re-accredited (4th Cycle) with <strong className="text-gold">'A' Grade by NAAC</strong>. Fostering knowledge, character, and discipline for over 135 years.
            </p>

            <div className="space-y-2 text-xs pt-1 text-slate-300">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{COLLEGE_INFO.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>{COLLEGE_INFO.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>{COLLEGE_INFO.email}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b-2 border-gold pb-1.5 inline-block">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>About the College</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('history')} className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>History & Milestones</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('administration')} className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>Board of Management</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('departments')} className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>Academic Departments (22)</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('programmes')} className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>Programmes (Aided & SF)</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('faculty')} className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>Faculty Directory</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Student & Exam Gateways */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b-2 border-gold pb-1.5 inline-block">
              Student Gateways
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => onNavigate('examination')} className="hover:text-gold transition-colors flex items-center space-x-1.5 font-semibold text-white">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>COE Exam Timetable & Results</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admissions')} className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>Admissions 2026-27</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('library')} className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>Dr. S. Radhakrishnan Library</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('placements')} className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>Placement & Training Cell</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('alumni')} className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>Alumni Association (Reg. 1945)</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('student-support')} className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>Anti-Ragging & ICC Cell</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Statutory & Affiliations */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b-2 border-gold pb-1.5 inline-block">
              Accreditation & Portals
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <a href="https://mkuniversity.ac.in" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span>Madurai Kamaraj University</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a href="https://www.ugc.gov.in" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span>University Grants Commission</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a href="http://naac.gov.in" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span>NAAC Accreditation</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a href="https://nlist.inflibnet.ac.in" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span>INFLIBNET N-LIST E-Library</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a href="https://nad.digilocker.gov.in" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span>DigiLocker / NAD Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold" />
                  <span>Right to Information (RTI)</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar (padded away from fixed corner widgets so Back to Top is never obscured) */}
        <div className="pt-6 flex flex-col items-center justify-center text-center text-xs text-slate-300 gap-4 sm:px-40">
          <button
            type="button"
            onClick={scrollToTop}
            className="px-4 py-2 rounded-full bg-navy-light hover:bg-gold hover:text-navy text-gold border border-gold/40 font-bold transition-all flex items-center space-x-1.5 text-xs shadow-md active:scale-95 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to Top</span>
          </button>
          <p className="text-slate-400">© {new Date().getFullYear()} The Madura College (Autonomous), Madurai. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
