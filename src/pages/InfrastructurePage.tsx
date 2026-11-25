import React from 'react';
import { Building2, BookOpen, Trophy, FlaskConical, Users, Wifi, Sun, CheckCircle2 } from 'lucide-react';
import { PageId } from '../types';
import { INFRASTRUCTURE_PHOTOS } from '../data/collegeData';

interface InfrastructurePageProps {
  onNavigate: (page: PageId) => void;
}

export const InfrastructurePage: React.FC<InfrastructurePageProps> = ({ onNavigate }) => {
  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase font-bold text-navy tracking-widest bg-navy-surface px-3 py-1 rounded border border-navy/20">
          Campus Ecosystem & Infrastructure
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">
          Infrastructure, Laboratories & Campus Blocks
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Spread across 130 acres facing the sacred Tiruparankundram hills, blending historic stone architecture with modern multimedia classrooms and DST-FIST research laboratories.
        </p>
      </div>

      {/* Main Grid with Actual Photographs */}
      <div className="space-y-8">
        {INFRASTRUCTURE_PHOTOS.map((facility, idx) => (
          <div key={idx} className="clean-card overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-0 items-center">
              <div className={`md:col-span-6 h-64 sm:h-72 overflow-hidden ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className={`md:col-span-6 p-6 sm:p-8 space-y-3 ${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                <span className="text-xs font-mono uppercase font-bold text-gold-dark">
                  Campus Facility 0{idx + 1}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-navy">
                  {facility.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {facility.desc}
                </p>
                <div className="pt-2 text-xs font-mono text-slate-500 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Maintained to official accreditation standards</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
