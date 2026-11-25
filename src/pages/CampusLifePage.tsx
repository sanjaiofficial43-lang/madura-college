import React from 'react';
import { Trophy, Shield, Users, Heart, Sparkles, Flag, Award, ChevronRight, Camera } from 'lucide-react';
import { PageId } from '../types';
import { REAL_GALLERY } from '../data/collegeData';

interface CampusLifePageProps {
  onNavigate: (page: PageId) => void;
}

export const CampusLifePage: React.FC<CampusLifePageProps> = ({ onNavigate }) => {
  const activities = [
    {
      title: "National Cadet Corps (NCC)",
      wings: "Army & Naval Wings",
      desc: "Our college houses distinguished NCC units. Cadets regularly represent Tamil Nadu in the prestigious Republic Day Parade (RDC) at New Delhi and Thal Sainik / Nau Sainik national camps.",
      tag: "Discipline & Patriotism"
    },
    {
      title: "National Service Scheme (NSS)",
      wings: "Multiple Active Units",
      desc: "Deeply engaged in village adoption around Madurai district, organizing blood donation drives, health checkups, environmental literacy, and tree plantation drives.",
      tag: "Community Upliftment"
    },
    {
      title: "Sports & Physical Education",
      wings: "T.S. Rajam Stadium & Pavilion",
      desc: "A powerhouse in university cricket, athletics, basketball, volleyball, and kabaddi, producing numerous university champions and state medalists.",
      tag: "Athletic Eminence"
    },
    {
      title: "Cultural & Literary Societies",
      wings: "Madura Fest & Tamil Mandram",
      desc: "A vibrant cultural canvas featuring inter-collegiate arts festivals, classical Tamil debates (Pattimandram), theatre productions, and music fests.",
      tag: "Aesthetics & Heritage"
    },
    {
      title: "Youth Red Cross & Rotaract",
      wings: "Humanitarian Outreach",
      desc: "First-aid training, disaster response preparation, and regular blood donation camps in collaboration with Government Rajaji Hospital, Madurai.",
      tag: "Compassionate Service"
    },
    {
      title: "Eco & Nature Club",
      wings: "Western Ghats Biodiversity",
      desc: "Botanical garden preservation, waste segregation campaigns, and biodiversity bird-watching expeditions across South Tamil Nadu.",
      tag: "Ecological Action"
    }
  ];

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase font-bold text-navy tracking-widest bg-navy-surface px-3 py-1 rounded border border-navy/20">
          Vibrant Student Experience
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">
          Campus Life & Student Organizations
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Education transcends classrooms at The Madura College. Our campus life builds leadership, camaraderie, physical fitness, and civic responsibility.
        </p>
      </div>

      {/* Grid of Student Wings */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activities.map((act, idx) => (
          <div key={idx} className="clean-card p-6 flex flex-col justify-between group">
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-navy-surface text-navy border border-navy/20 uppercase">
                {act.tag}
              </span>
              <h3 className="text-lg font-bold text-navy group-hover:text-navy-light transition-colors">
                {act.title}
              </h3>
              <p className="text-xs font-mono text-gold-dark font-semibold">{act.wings}</p>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">
                {act.desc}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 text-xs text-slate-500 font-mono">
              Active Student Participation
            </div>
          </div>
        ))}
      </div>

      {/* =========================================================================
          CAMPUS VISUAL ARCHIVE COLUMN: Glimpses of Celebrations, Sports & Convocations
      ========================================================================== */}
      {/* Campus Visual Archive — Organized into 3 Distinct Columns */}
      <section className="clean-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 pb-4 gap-2">
          <div>
            <div className="flex items-center space-x-2">
              <span className="h-0.5 w-6 bg-gold inline-block"></span>
              <span className="text-xs font-mono uppercase font-bold text-navy tracking-wider">
                Campus Visual Archive
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-navy mt-1">
              Glimpses of Celebrations, Sports & Convocations
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Archival photographic records segregated across student celebrations, athletic meets, and graduation ceremonies.
            </p>
          </div>
          <button
            onClick={() => onNavigate('gallery')}
            className="text-xs font-bold text-navy hover:text-gold-dark uppercase font-mono flex items-center space-x-1 shrink-0"
          >
            <span>Explore Full Gallery & Lightbox</span>
            <ChevronRight className="w-4 h-4 text-gold" />
          </button>
        </div>

        {/* 3 Separate Columns: Celebrations, Sports, Convocations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1: Celebrations */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <span className="p-1.5 rounded-md bg-amber-100 text-amber-800 text-sm">🎉</span>
                <h3 className="font-display font-bold text-navy text-sm sm:text-base">Celebrations & Culture</h3>
              </div>
              <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600">
                Column 1
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Pulari cultural fest, literary galas, Pongal festivities, and heritage illuminations.
            </p>
            <div className="space-y-3">
              <div className="clean-card overflow-hidden group">
                <div className="h-44 overflow-hidden relative">
                  <img
                    src="https://www.maduracollege.edu.in/images/IMG_5646.JPG"
                    alt="Pulari Cultural Stage Extravaganza"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-navy text-gold text-[10px] font-bold font-mono uppercase">
                    Culture & Music
                  </span>
                  <span className="absolute bottom-2 left-2 right-2 text-white font-bold text-xs drop-shadow leading-tight">
                    Pulari Cultural Extravaganza
                  </span>
                </div>
              </div>
              <div className="clean-card overflow-hidden group">
                <div className="h-36 overflow-hidden relative">
                  <img
                    src="https://www.maduracollege.edu.in/images/IMG_5821.JPG"
                    alt="Inter-Collegiate Literary Competitions"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-navy text-gold text-[10px] font-bold font-mono uppercase">
                    Literary Fest
                  </span>
                  <span className="absolute bottom-2 left-2 right-2 text-white font-bold text-xs drop-shadow leading-tight">
                    Inter-Collegiate Competitions
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Sports */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <span className="p-1.5 rounded-md bg-blue-100 text-blue-800 text-sm">🏆</span>
                <h3 className="font-display font-bold text-navy text-sm sm:text-base">Sports & Athletics</h3>
              </div>
              <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600">
                Column 2
              </span>
            </div>
            <p className="text-xs text-slate-500">
              NCC ceremonial drills, university sports meets, cricket tournaments, and athletic achievements.
            </p>
            <div className="space-y-3">
              <div className="clean-card overflow-hidden group">
                <div className="h-44 overflow-hidden relative">
                  <img
                    src="https://www.maduracollege.edu.in/images/IMG_5762.JPG"
                    alt="NCC Cadets Parade & Sports"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-navy text-gold text-[10px] font-bold font-mono uppercase">
                    NCC & Drill
                  </span>
                  <span className="absolute bottom-2 left-2 right-2 text-white font-bold text-xs drop-shadow leading-tight">
                    NCC Cadets Ceremonial Parade
                  </span>
                </div>
              </div>
              <div className="clean-card overflow-hidden group">
                <div className="h-36 overflow-hidden relative">
                  <img
                    src="https://www.maduracollege.edu.in/images/IMG_1867.JPG"
                    alt="Annual Sports Arena"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-navy text-gold text-[10px] font-bold font-mono uppercase">
                    Athletics
                  </span>
                  <span className="absolute bottom-2 left-2 right-2 text-white font-bold text-xs drop-shadow leading-tight">
                    Annual Athletic Track & Field
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Convocations */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <span className="p-1.5 rounded-md bg-emerald-100 text-emerald-800 text-sm">🎓</span>
                <h3 className="font-display font-bold text-navy text-sm sm:text-base">Convocations & Honors</h3>
              </div>
              <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600">
                Column 3
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Graduation day ceremonies, degree conferrals, university gold medal presentations, and academic honor rolls.
            </p>
            <div className="space-y-3">
              <div className="clean-card overflow-hidden group">
                <div className="h-44 overflow-hidden relative">
                  <img
                    src="https://www.maduracollege.edu.in/images/IMG_1980.JPG"
                    alt="Student Convocation Ceremony"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-navy text-gold text-[10px] font-bold font-mono uppercase">
                    Graduation Day
                  </span>
                  <span className="absolute bottom-2 left-2 right-2 text-white font-bold text-xs drop-shadow leading-tight">
                    Annual Convocation Ceremony
                  </span>
                </div>
              </div>
              <div className="clean-card overflow-hidden group">
                <div className="h-36 overflow-hidden relative">
                  <img
                    src="https://www.maduracollege.edu.in/images/IMG_6394.JPG"
                    alt="Graduation Honor Roll"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-navy text-gold text-[10px] font-bold font-mono uppercase">
                    Degree Conferral
                  </span>
                  <span className="absolute bottom-2 left-2 right-2 text-white font-bold text-xs drop-shadow leading-tight">
                    Graduation Honor Roll & Medals
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
