import React from 'react';
import { Target, Compass, Sparkles, Heart, Shield, CheckCircle2, ChevronRight } from 'lucide-react';
import { PageId } from '../types';
import { COLLEGE_INFO } from '../data/collegeData';

interface VisionMissionPageProps {
  onNavigate: (page: PageId) => void;
}

export const VisionMissionPage: React.FC<VisionMissionPageProps> = ({ onNavigate }) => {
  const coreValues = [
    {
      title: "Vidya Dharmena Shobathe (வித்யா தர்மேண சோபதே)",
      subtitle: "Righteousness in Learning",
      desc: "Knowledge achieves true grandeur only when guided by moral rectitude, empathy, and social accountability."
    },
    {
      title: "Social Equity & Inclusion",
      subtitle: "Empowering Diverse Backgrounds",
      desc: "Providing world-class higher education to first-generation learners and economically disadvantaged students from across Southern Tamil Nadu."
    },
    {
      title: "Scientific Inquiry & Rigor",
      subtitle: "Uncompromising Truth",
      desc: "Cultivating critical rationalism, empirical research methodology, and evidence-based problem-solving in sciences and humanities."
    },
    {
      title: "Civic Consciousness & Patriotism",
      subtitle: "Service to the Nation",
      desc: "Instilling deep civic duty, ethical citizenship, and active volunteerism through NCC, NSS, and community engagement."
    }
  ];

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase font-bold text-navy tracking-widest bg-navy-surface px-3 py-1 rounded border border-navy/20">
          Philosophical Anchor
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">
          Vision, Mission & Core Values
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          The guiding moral compass and academic aspirations directing The Madura College through every milestone since 1889.
        </p>
      </div>

      {/* Motto Banner */}
      <div className="clean-card p-8 sm:p-10 bg-navy text-white text-center border-t-4 border-gold shadow-md">
        <span className="text-xs font-mono text-gold uppercase tracking-widest block font-bold mb-2">
          Official Institutional Motto
        </span>
        <h2 className="text-2xl sm:text-4xl font-bold font-display text-white">
          {COLLEGE_INFO.mottoSanskrit}
        </h2>
        <p className="text-base sm:text-xl text-gold-light font-serif italic mt-2">
          "{COLLEGE_INFO.mottoEnglish}"
        </p>
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
          Inspired by the ancient philosophical principle that education is complete only when adorned with righteousness, ethical duty, and moral uprightness.
        </p>
      </div>

      {/* Vision & Mission Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="clean-card p-6 sm:p-8 space-y-3">
          <div className="w-12 h-12 rounded-lg bg-navy text-gold flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <span className="text-xs font-mono text-gold-dark uppercase font-bold block">
            The Horizon
          </span>
          <h3 className="text-xl font-bold font-display text-navy">Institutional Vision</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            To produce well-disciplined, professionally competent, spiritually oriented, socially committed, and morally upright students through quality education, empirical research, and value-based pedagogy.
          </p>
        </div>

        <div className="clean-card p-6 sm:p-8 space-y-3">
          <div className="w-12 h-12 rounded-lg bg-navy text-gold flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <span className="text-xs font-mono text-gold-dark uppercase font-bold block">
            The Purpose
          </span>
          <h3 className="text-xl font-bold font-display text-navy">Institutional Mission</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>To provide inclusive, high-quality higher education accessible to underprivileged and rural youth.</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>To modernize academic curricula continuously through autonomous academic freedom, incorporating scientific developments.</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>To foster high-impact research, publications, and industry collaborations.</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>To cultivate ethical leadership, civic mindfulness, and environmental sustainability in every graduate.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Core Values Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-display font-bold text-navy text-center">
          Our Core Value Charter
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {coreValues.map((val, idx) => (
            <div key={idx} className="clean-card p-5 space-y-2">
              <span className="text-xs font-mono text-gold-dark font-bold block">
                Pillar 0{idx + 1}
              </span>
              <h4 className="text-sm font-bold text-navy">{val.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
