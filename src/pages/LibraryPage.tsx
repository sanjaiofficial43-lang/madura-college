import React from 'react';
import { Globe, Search, Database, ExternalLink, Bookmark, Clock } from 'lucide-react';
import { PageId } from '../types';

interface LibraryPageProps {
  onNavigate: (page: PageId) => void;
}

export const LibraryPage: React.FC<LibraryPageProps> = ({ onNavigate: _onNavigate }) => {
  return (
    <div className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 font-sans">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-block text-xs font-sans tracking-wider text-navy uppercase font-bold px-3.5 py-1.5 rounded-full bg-navy-surface border border-navy/20">
          Knowledge Sanctuary
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-navy tracking-tight">
          Dr. S. Radhakrishnan Central Library
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          One of the largest collegiate libraries in Southern Tamil Nadu, housing over 1,10,000 volumes, rare century-old manuscripts, and modern digital subscriptions through INFLIBNET N-LIST.
        </p>

        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <a
            href="https://nlist.inflibnet.ac.in/"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs sm:text-sm font-semibold flex items-center space-x-2 transition-all shadow-md"
          >
            <span>INFLIBNET N-LIST Login</span>
            <ExternalLink className="w-4 h-4 text-gold" />
          </a>
          <button
            onClick={() => alert("OPAC Web Catalogue: Opening automated campus catalog index...")}
            className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-navy text-xs sm:text-sm font-semibold border border-slate-300 flex items-center space-x-2 transition-all shadow-xs"
          >
            <Search className="w-4 h-4 text-gold-dark" />
            <span>OPAC Online Book Search</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-6 clean-card text-center">
          <span className="text-2xl sm:text-4xl font-extrabold font-sans text-navy">1,10,000+</span>
          <span className="text-xs font-sans font-semibold text-gold-dark block mt-1">Printed Books</span>
        </div>
        <div className="p-6 clean-card text-center">
          <span className="text-2xl sm:text-4xl font-extrabold font-sans text-navy">6,000+</span>
          <span className="text-xs font-sans font-semibold text-slate-600 block mt-1">E-Journals (N-LIST)</span>
        </div>
        <div className="p-6 clean-card text-center">
          <span className="text-2xl sm:text-4xl font-extrabold font-sans text-navy">1,99,500+</span>
          <span className="text-xs font-sans font-semibold text-gold-dark block mt-1">E-Books Access</span>
        </div>
        <div className="p-6 clean-card text-center">
          <span className="text-2xl sm:text-4xl font-extrabold font-sans text-navy">200+</span>
          <span className="text-xs font-sans font-semibold text-slate-600 block mt-1">Reading Hall Seating</span>
        </div>
      </div>

      {/* Key Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 clean-card space-y-3">
          <div className="w-12 h-12 rounded-xl bg-navy text-gold flex items-center justify-center shadow-sm">
            <Bookmark className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-navy">Rare Manuscripts Section</h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            Preserving centuries-old classical Tamil palm-leaf manuscripts, historical colonial gazetteers, and rare first-edition philosophical treatises.
          </p>
        </div>

        <div className="p-6 clean-card space-y-3">
          <div className="w-12 h-12 rounded-xl bg-navy text-gold flex items-center justify-center shadow-sm">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-navy">Digital Cyber Center</h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            40 high-speed networked terminals providing unrestricted access to DELNET, Shodhganga, National Digital Library (NDLI), and institutional digital archives.
          </p>
        </div>

        <div className="p-6 clean-card space-y-3">
          <div className="w-12 h-12 rounded-xl bg-navy text-gold flex items-center justify-center shadow-sm">
            <Database className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-navy">Barcoded Automated Circulation</h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            Complete automation using modern Integrated Library Management Software (ILMS) with barcode scanning for rapid book issuance, return, and inventory tracking.
          </p>
        </div>
      </div>

      {/* Library Timings & Rules */}
      <div className="clean-card p-6 sm:p-8 border-l-4 border-l-navy flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-sans text-gold-dark uppercase font-bold flex items-center space-x-1.5">
            <Clock className="w-4 h-4" />
            <span>Operational Schedule</span>
          </span>
          <h4 className="text-xl font-bold font-sans text-navy">Library Working Hours</h4>
          <p className="text-sm text-slate-700">
            Open Monday to Saturday: 8:30 AM to 5:30 PM | Reading Halls open till 7:00 PM during autonomous examination months.
          </p>
        </div>
        <div className="text-xs sm:text-sm font-semibold text-navy bg-navy-surface px-4 py-2.5 rounded-xl border border-navy/15">
          <span>Librarian Desk: library@maduracollege.edu.in</span>
        </div>
      </div>
    </div>
  );
};
