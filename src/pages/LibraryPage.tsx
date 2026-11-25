import React from 'react';
import { BookOpen, Globe, Search, Database, ExternalLink, CheckCircle2, Bookmark, Clock } from 'lucide-react';
import { PageId } from '../types';

interface LibraryPageProps {
  onNavigate: (page: PageId) => void;
}

export const LibraryPage: React.FC<LibraryPageProps> = ({ onNavigate }) => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono tracking-widest text-neoncyan uppercase font-bold px-3 py-1 rounded-full bg-electric/15 border border-electric/30">
          Knowledge Sanctuary
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-white">
          Dr. S. Radhakrishnan Central Library
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          One of the largest collegiate libraries in Southern Tamil Nadu, housing over 1,10,000 volumes, rare century-old manuscripts, and modern digital subscriptions through INFLIBNET N-LIST.
        </p>

        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <a
            href="https://nlist.inflibnet.ac.in/"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-xl bg-electric hover:bg-electric-hover text-white text-xs font-semibold flex items-center space-x-2 transition-all shadow-lg shadow-electric/25"
          >
            <span>INFLIBNET N-LIST Login</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={() => alert("OPAC Web Catalogue: Opening automated campus catalog index...")}
            className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold border border-white/10 flex items-center space-x-2 transition-all"
          >
            <Search className="w-3.5 h-3.5 text-neoncyan" />
            <span>OPAC Online Book Search</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-6 rounded-2xl glass-panel border border-electric/30 text-center">
          <span className="text-3xl sm:text-4xl font-extrabold font-display text-white">1,10,000+</span>
          <span className="text-xs font-mono text-neoncyan block mt-1">Printed Books</span>
        </div>
        <div className="p-6 rounded-2xl glass-panel border border-electric/30 text-center">
          <span className="text-3xl sm:text-4xl font-extrabold font-display text-neoncyan">6,000+</span>
          <span className="text-xs font-mono text-slate-300 block mt-1">E-Journals (N-LIST)</span>
        </div>
        <div className="p-6 rounded-2xl glass-panel border border-electric/30 text-center">
          <span className="text-3xl sm:text-4xl font-extrabold font-display text-white">1,99,500+</span>
          <span className="text-xs font-mono text-neoncyan block mt-1">E-Books Access</span>
        </div>
        <div className="p-6 rounded-2xl glass-panel border border-electric/30 text-center">
          <span className="text-3xl sm:text-4xl font-extrabold font-display text-neoncyan">200+</span>
          <span className="text-xs font-mono text-slate-300 block mt-1">Reading Hall Seating</span>
        </div>
      </div>

      {/* Key Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl glass-panel border border-white/10 space-y-3">
          <div className="w-12 h-12 rounded-xl bg-electric/20 text-neoncyan border border-electric/30 flex items-center justify-center">
            <Bookmark className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Rare Manuscripts Section</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Preserving centuries-old classical Tamil palm-leaf manuscripts, historical colonial gazetteers, and rare first-edition philosophical treatises.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-panel border border-white/10 space-y-3">
          <div className="w-12 h-12 rounded-xl bg-electric/20 text-neoncyan border border-electric/30 flex items-center justify-center">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Digital Cyber Center</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            40 high-speed networked terminals providing unrestricted access to DELNET, Shodhganga, National Digital Library (NDLI), and institutional digital archives.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-panel border border-white/10 space-y-3">
          <div className="w-12 h-12 rounded-xl bg-electric/20 text-neoncyan border border-electric/30 flex items-center justify-center">
            <Database className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Barcoded Automated Circulation</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Complete automation using modern Integrated Library Management Software (ILMS) with barcode scanning for rapid book issuance, return, and inventory tracking.
          </p>
        </div>
      </div>

      {/* Library Timings & Rules */}
      <div className="glass-panel rounded-3xl p-8 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-mono text-neoncyan uppercase font-bold flex items-center space-x-1.5">
            <Clock className="w-4 h-4" />
            <span>Operational Schedule</span>
          </span>
          <h4 className="text-xl font-bold font-display text-white">Library Working Hours</h4>
          <p className="text-xs text-slate-300">
            Open Monday to Saturday: 8:30 AM to 5:30 PM | Reading Halls open till 7:00 PM during autonomous examination months.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-400">
          <span>Librarian Desk: library@maduracollege.edu.in</span>
        </div>
      </div>
    </div>
  );
};
