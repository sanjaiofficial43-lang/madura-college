import React, { useState } from 'react';
import { Camera, Eye, X, Award, Trophy, Sparkles, Filter, Columns3 } from 'lucide-react';
import { PageId } from '../types';
import { REAL_GALLERY } from '../data/collegeData';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'columns' | 'all'>('columns');
  const [activeImage, setActiveImage] = useState<any | null>(null);

  // 3 distinct columns of verified records
  const CELEBRATIONS = [
    { title: "Pulari Cultural Stage Extravaganza", image: "https://www.maduracollege.edu.in/images/IMG_5646.JPG", cat: "Cultural Fest", date: "Annual Youth Gala" },
    { title: "Inter-Collegiate Literary Competitions", image: "https://www.maduracollege.edu.in/images/IMG_5821.JPG", cat: "Literary Fest", date: "Inter-College Meet" },
    { title: "College Day Celebrations & Fine Arts", image: "https://www.maduracollege.edu.in/images/IMG_2382.JPG", cat: "College Day", date: "Heritage Aud" },
  ];

  const SPORTS = [
    { title: "NCC Cadets Ceremonial Parade & Drill", image: "https://www.maduracollege.edu.in/images/IMG_5762.JPG", cat: "NCC & Drill", date: "Republic Day & Sports Meet" },
    { title: "Annual Athletic Track & Field Events", image: "https://www.maduracollege.edu.in/images/IMG_1867.JPG", cat: "Athletics", date: "College Grounds" },
  ];

  const CONVOCATIONS = [
    { title: "Student Convocation & Degree Conferral", image: "https://www.maduracollege.edu.in/images/IMG_1980.JPG", cat: "Convocation", date: "Graduation Hall" },
    { title: "Graduation Day Academic Honor Roll", image: "https://www.maduracollege.edu.in/images/IMG_6394.JPG", cat: "Honor Roll", date: "Gold Medals & Degrees" },
  ];

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Page Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="flex items-center justify-center space-x-2">
          <span className="h-0.5 w-6 bg-gold inline-block"></span>
          <span className="text-xs font-mono uppercase font-bold text-navy tracking-widest bg-navy-surface px-3 py-1 rounded border border-navy/20">
            Campus Visual Archive
          </span>
          <span className="h-0.5 w-6 bg-gold inline-block"></span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-navy">
          Glimpses of Celebrations, Sports & Convocations
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Official photographic archive of The Madura College (Autonomous). Curated into distinct columns capturing student celebrations, athletic championships, and academic convocations.
        </p>

        {/* View Toggle */}
        <div className="pt-2 flex justify-center items-center space-x-2">
          <button
            onClick={() => setActiveTab('columns')}
            className={`px-4 py-2 rounded-lg text-xs font-bold font-mono uppercase transition-all flex items-center space-x-2 ${
              activeTab === 'columns'
                ? 'bg-navy text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Columns3 className="w-4 h-4 text-gold" />
            <span>3-Column Classified View</span>
          </button>
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-lg text-xs font-bold font-mono uppercase transition-all flex items-center space-x-2 ${
              activeTab === 'all'
                ? 'bg-navy text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Filter className="w-4 h-4 text-gold" />
            <span>All Archive Grid</span>
          </button>
        </div>
      </div>

      {/* 3-Column Structured Layout */}
      {activeTab === 'columns' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {/* Column 1: Celebrations */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <span className="p-2 rounded-lg bg-amber-100 text-amber-700">
                  <Sparkles className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-navy text-base">Celebrations</h3>
                  <span className="text-[11px] text-slate-500 font-mono">Column 1 • Cultural & Fests</span>
                </div>
              </div>
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                {CELEBRATIONS.length} Records
              </span>
            </div>
            <div className="p-4 space-y-4">
              {CELEBRATIONS.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveImage(item)}
                  className="clean-card overflow-hidden group cursor-pointer border border-slate-200 hover:border-gold transition-colors"
                >
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"></div>
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-navy text-gold text-[10px] font-mono font-bold uppercase">
                      {item.cat}
                    </span>
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                      <p className="font-bold text-xs leading-snug drop-shadow">{item.title}</p>
                      <p className="text-[10px] text-slate-300 font-mono mt-0.5">{item.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Sports */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <span className="p-2 rounded-lg bg-blue-100 text-blue-700">
                  <Trophy className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-navy text-base">Sports & Athletics</h3>
                  <span className="text-[11px] text-slate-500 font-mono">Column 2 • NCC & Tournaments</span>
                </div>
              </div>
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
                {SPORTS.length} Records
              </span>
            </div>
            <div className="p-4 space-y-4">
              {SPORTS.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveImage(item)}
                  className="clean-card overflow-hidden group cursor-pointer border border-slate-200 hover:border-gold transition-colors"
                >
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"></div>
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-navy text-gold text-[10px] font-mono font-bold uppercase">
                      {item.cat}
                    </span>
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                      <p className="font-bold text-xs leading-snug drop-shadow">{item.title}</p>
                      <p className="text-[10px] text-slate-300 font-mono mt-0.5">{item.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Convocations */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <span className="p-2 rounded-lg bg-emerald-100 text-emerald-700">
                  <Award className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-navy text-base">Convocations</h3>
                  <span className="text-[11px] text-slate-500 font-mono">Column 3 • Degrees & Honors</span>
                </div>
              </div>
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                {CONVOCATIONS.length} Records
              </span>
            </div>
            <div className="p-4 space-y-4">
              {CONVOCATIONS.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveImage(item)}
                  className="clean-card overflow-hidden group cursor-pointer border border-slate-200 hover:border-gold transition-colors"
                >
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"></div>
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-navy text-gold text-[10px] font-mono font-bold uppercase">
                      {item.cat}
                    </span>
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                      <p className="font-bold text-xs leading-snug drop-shadow">{item.title}</p>
                      <p className="text-[10px] text-slate-300 font-mono mt-0.5">{item.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Full Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REAL_GALLERY.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setActiveImage(item)}
              className="clean-card overflow-hidden group cursor-pointer border border-slate-200 hover:border-gold transition-colors"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-navy text-gold text-[10px] font-mono font-bold uppercase">
                  {item.cat}
                </span>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h4 className="font-bold text-sm leading-snug drop-shadow">{item.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/80 backdrop-blur-sm">
          <div className="relative max-w-3xl w-full bg-white rounded-xl overflow-hidden shadow-2xl animate-fadeIn">
            <div className="p-4 flex items-center justify-between border-b border-slate-200 bg-slate-50">
              <div>
                <h3 className="font-bold text-navy text-sm font-display">{activeImage.title}</h3>
                <span className="text-[10px] text-slate-500 font-mono uppercase">{activeImage.cat}</span>
              </div>
              <button
                onClick={() => setActiveImage(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-hidden flex items-center justify-center bg-slate-900">
              <img
                src={activeImage.image}
                alt={activeImage.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="p-3 bg-slate-50 text-right text-xs font-mono text-slate-500">
              The Madura College (Autonomous) • Official Visual Archive
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

