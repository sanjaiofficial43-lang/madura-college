import React from 'react';
import { Shield, Award, CheckCircle2, BookOpen, Users, Compass, ChevronRight, FileText } from 'lucide-react';
import { PageId } from '../types';
import { COLLEGE_INFO, LEADERSHIP } from '../data/collegeData';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase font-bold text-navy tracking-widest bg-navy-surface px-3 py-1 rounded border border-navy/20">
          Institutional Heritage Since 1889
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">
          About The Madura College (Autonomous)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          One of the oldest and most revered institutions of higher education in South India, upholding human integrity, democratic access, and intellectual rigor for more than thirteen decades.
        </p>
      </div>

      {/* College Image Banner */}
      <div className="clean-card overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div className="h-64 sm:h-80 overflow-hidden">
            <img 
              src="https://www.maduracollege.edu.in/images/banner-11-3.jpg" 
              alt="The Madura College Heritage Block" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-8 flex flex-col justify-center space-y-3 bg-white">
            <span className="text-xs font-mono font-bold uppercase text-gold-dark">
              130-Acre Academic Sanctuary
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-navy">
              A Living Tradition of Scholarship & Character
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Founded following the historic Wood's Dispatch of 1854 as a Zilla School and elevated to collegiate standing in 1889, The Madura College has served generations of students with dedication. Conferred autonomous status in 1978 and re-accredited with 'A' Grade by NAAC.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('history')}
                className="px-4 py-2 rounded bg-navy hover:bg-navy-light text-white text-xs font-semibold flex items-center space-x-1.5 transition-all"
              >
                <span>Read Full Chronological Milestones</span>
                <ChevronRight className="w-3.5 h-3.5 text-gold" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="clean-card p-6 space-y-3">
          <div className="w-12 h-12 rounded-lg bg-navy text-gold flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-navy">NAAC 'A' Grade (4th Cycle)</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Consistently re-accredited with 'A' Grade across multiple cycles by the National Assessment and Accreditation Council (NAAC), certifying peerless academic quality.
          </p>
        </div>

        <div className="clean-card p-6 space-y-3">
          <div className="w-12 h-12 rounded-lg bg-navy text-gold flex items-center justify-center">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-navy">Autonomous Pioneer (1978)</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Conferred autonomous status by the University Grants Commission in 1978. Empowered to formulate innovative curricula, continuous internal assessment, and dynamic syllabi.
          </p>
        </div>

        <div className="clean-card p-6 space-y-3">
          <div className="w-12 h-12 rounded-lg bg-navy text-gold flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-navy">Community & Democratic Board</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Governed by The Madura College Board, established in 1905 by eminent citizens and philanthropists of Madurai as a registered public institutional trust.
          </p>
        </div>
      </div>

      {/* Emblem & Coat of Arms Detail */}
      <div className="clean-card p-6 sm:p-10 border border-slate-200 space-y-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-mono text-gold-dark uppercase font-bold">
            Heraldic Philosophy
          </span>
          <h2 className="text-2xl font-display font-bold text-navy">
            Coat of Arms & Official College Seal
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            The seal of The Madura College embodies timeless Vedic symbolism, spiritual ideals, and civic virtue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="text-sm font-bold text-navy">The Majestic Lion</h4>
            <p className="text-xs text-slate-600">Vehicle of Shakti, representing sovereign strength, valor, and conquest over ignorance (Tamas).</p>
          </div>
          <div className="p-4 rounded-lg bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="text-sm font-bold text-navy">The Elephant Head (Ganesha)</h4>
            <p className="text-xs text-slate-600">Lord of wisdom and obstacle-remover, blessing students with intellectual triumph.</p>
          </div>
          <div className="p-4 rounded-lg bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="text-sm font-bold text-navy">Red & White Lotuses</h4>
            <p className="text-xs text-slate-600">Rising pristine from terrestrial soil, signifying the ascent of the human spirit toward purity.</p>
          </div>
          <div className="p-4 rounded-lg bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="text-sm font-bold text-navy">The Pranava (Om)</h4>
            <p className="text-xs text-slate-600">The primordial cosmic vibration, standing as the eternal cornerstone of human progress.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
