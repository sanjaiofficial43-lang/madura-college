import React, { useState } from 'react';
import { 
  Menu, X, Search, ChevronDown, ChevronUp, GraduationCap, Phone, Mail, 
  ExternalLink, Clock, ShieldCheck, FileText, ArrowRight, Camera, Compass,
  BookOpen, Landmark, ChevronRight
} from 'lucide-react';
import { PageId } from '../types';
import { COLLEGE_INFO } from '../data/collegeData';
import { OFFICIAL_SITEMAP, SitemapSection } from '../data/officialSitemap';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSearch: () => void;
  onOpenPortals: () => void;
  onOpenQuickFinder: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenSearch,
  onOpenPortals,
  onOpenQuickFinder,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [expandedMobileSection, setExpandedMobileSection] = useState<string | null>(null);

  // Home + Official Sections from sitemap
  const navMenuItems = [
    { id: 'home', label: 'Home', page: 'home' as PageId, highlight: false, hasDropdown: false, items: [] as any[] },
    ...OFFICIAL_SITEMAP.map(s => ({
      id: s.id,
      label: s.title,
      page: s.page,
      highlight: s.highlight,
      hasDropdown: s.items.length > 0,
      items: s.items
    }))
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const toggleMobileAccordion = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedMobileSection(prev => (prev === id ? null : id));
  };

  return (
    <header className="w-full bg-white border-b border-surface-border shadow-sm sticky top-0 z-50">
      {/* Official Header Branding with Dual Logos & Quick Finder */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3.5 flex items-center justify-between">
        {/* Left Official Logo & Name */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-2.5 sm:space-x-4 cursor-pointer select-none group min-w-0"
        >
          <img 
            src={COLLEGE_INFO.logos.primary}
            alt="The Madura College Seal" 
            className="w-11 h-11 xs:w-13 xs:h-13 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain drop-shadow-sm group-hover:scale-105 transition-transform shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              <span className="text-[11px] sm:text-sm font-bold text-crimson font-serif tracking-wider truncate">
                {COLLEGE_INFO.tamilName}
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono px-1.5 py-0.2 sm:px-2 sm:py-0.5 rounded bg-navy-surface text-navy font-bold border border-navy/20 shrink-0">
                AUTONOMOUS
              </span>
            </div>
            <h1 className="text-base sm:text-2xl md:text-3xl font-display font-black text-navy tracking-tight group-hover:text-navy-light transition-colors truncate">
              THE MADURA COLLEGE
            </h1>
            <p className="text-[10px] sm:text-xs text-slate-600 font-medium tracking-tight truncate">
              Affiliated to Madurai Kamaraj University • NAAC 'A' • Estd. 1889
            </p>
          </div>
        </div>

        {/* Right Desktop Quick Page Finder & Emblem */}
        <div className="hidden lg:flex items-center space-x-3 shrink-0">
          <button
            onClick={onOpenQuickFinder}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-navy hover:bg-gold hover:text-navy text-white text-xs font-mono font-bold uppercase transition-all shadow-sm border border-navy-light active:scale-95"
            title="Open Complete Official Sitemap & Directory"
          >
            <Compass className="w-4 h-4 text-gold" />
            <span>⚡ Quick Page Finder</span>
          </button>

          <img 
            src={COLLEGE_INFO.logos.secondary} 
            alt="The Madura College Insignia" 
            className="h-14 sm:h-16 object-contain"
          />
        </div>

        {/* Mobile controls (Compact & Touch Friendly) */}
        <div className="flex items-center space-x-1.5 sm:space-x-2 xl:hidden shrink-0">
          <button
            onClick={onOpenQuickFinder}
            className="p-2 sm:p-2.5 rounded-lg bg-gold text-navy font-bold shadow-xs active:scale-95 touch-manipulation"
            title="Quick Page Finder"
            aria-label="Quick Page Finder"
          >
            <Compass className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenSearch}
            className="p-2 sm:p-2.5 rounded-lg bg-surface-muted text-navy border border-surface-border hover:bg-slate-200 active:scale-95 touch-manipulation"
            title="Search"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 sm:p-2.5 rounded-lg bg-navy text-white hover:bg-navy-light active:scale-95 touch-manipulation"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Primary Academic Navigation Strip for Desktop */}
      <nav className="hidden xl:block bg-navy border-t-2 border-gold shadow-md">
        <div className="max-w-[1440px] mx-auto px-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5 min-w-0">
            {navMenuItems.map((item) => (
              <div 
                key={item.id} 
                className="relative"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.id)}
                onMouseLeave={() => item.hasDropdown && setActiveDropdown(null)}
              >
                <button
                  onClick={() => {
                    if (item.page) {
                      handleNavClick(item.page);
                    }
                  }}
                  className={`flex items-center space-x-0.5 px-1.5 2xl:px-2 py-2.5 text-[10.5px] 2xl:text-[11px] font-semibold tracking-tight transition-all uppercase font-sans whitespace-nowrap ${
                    currentPage === item.id || (item.page && currentPage === item.page)
                      ? 'bg-navy-deep text-gold border-b-2 border-gold font-bold'
                      : item.highlight
                      ? 'text-white bg-crimson hover:bg-red-700 px-2'
                      : 'text-white hover:bg-navy-light hover:text-gold'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && <ChevronDown className="w-2.5 h-2.5 opacity-80 shrink-0" />}
                </button>

                {/* Dropdown Menu */}
                {item.hasDropdown && activeDropdown === item.id && (
                  <div className="absolute top-full left-0 w-72 bg-white border border-slate-200 shadow-2xl py-1 rounded-b-lg z-50 animate-in fade-in slide-in-from-top-1 duration-150 max-h-[75vh] overflow-y-auto">
                    {item.items.map((sub, sIdx) => (
                      <div key={sIdx}>
                        {sub.isExternal && sub.url ? (
                          <a
                            href={sub.url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-between px-4 py-2.5 text-xs text-slate-700 hover:bg-surface-muted hover:text-navy border-b border-slate-100 last:border-b-0 transition-colors group"
                          >
                            <span className="font-medium group-hover:font-semibold">{sub.title}</span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 flex items-center space-x-1">
                              <span>PDF</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </span>
                          </a>
                        ) : (
                          <button
                            onClick={() => sub.page && handleNavClick(sub.page)}
                            className="w-full text-left px-4 py-2.5 text-xs text-slate-700 hover:bg-surface-muted hover:text-navy border-b border-slate-100 last:border-b-0 transition-colors flex items-center justify-between group"
                          >
                            <span className="font-medium group-hover:font-semibold">{sub.title}</span>
                            <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-navy group-hover:translate-x-0.5 transition-all" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center space-x-1.5 py-1.5 shrink-0">
            <button
              onClick={onOpenQuickFinder}
              className="flex items-center space-x-1 px-2 py-1 rounded bg-gold/20 text-gold hover:bg-gold hover:text-navy transition-colors text-[11px] font-mono font-bold whitespace-nowrap"
            >
              <Compass className="w-3 h-3 text-gold" />
              <span>Sitemap</span>
            </button>

            <button
              onClick={onOpenSearch}
              className="flex items-center space-x-1 px-2.5 py-1 rounded bg-navy-light text-slate-200 hover:text-white hover:bg-navy-deep transition-colors text-[11px] font-medium border border-slate-700 whitespace-nowrap"
            >
              <Search className="w-3 h-3 text-gold" />
              <span>Search</span>
              <kbd className="text-[9px] bg-navy px-1 py-0.5 rounded text-slate-300 font-mono">⌘K</kbd>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu (Collapsible Accordion with Tap Targets) */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 px-4 py-3 max-h-[82vh] overflow-y-auto space-y-2.5 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          {/* Quick Action Bar for Mobile */}
          <div className="grid grid-cols-2 gap-2 pt-1 pb-2 border-b border-slate-200">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuickFinder();
              }}
              className="py-2.5 px-3 rounded-xl bg-navy text-white text-xs font-bold font-mono uppercase flex items-center justify-center space-x-1.5 shadow-sm active:scale-95 touch-manipulation"
            >
              <Compass className="w-4 h-4 text-gold" />
              <span>⚡ Quick Finder</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPortals();
              }}
              className="py-2.5 px-3 rounded-xl bg-gold text-navy text-xs font-bold font-mono uppercase flex items-center justify-center space-x-1.5 shadow-sm active:scale-95 touch-manipulation"
            >
              <GraduationCap className="w-4 h-4 text-navy" />
              <span>Student Portals</span>
            </button>
          </div>

          {/* Quick Shortcuts Pill Bar */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs font-mono font-bold">
            <button
              onClick={() => handleNavClick('administration')}
              className="px-3 py-1.5 rounded-full bg-slate-100 text-navy border border-slate-200 shrink-0 flex items-center space-x-1"
            >
              <Landmark className="w-3.5 h-3.5 text-gold-dark" />
              <span>Administration</span>
            </button>
            <button
              onClick={() => handleNavClick('programmes')}
              className="px-3 py-1.5 rounded-full bg-slate-100 text-navy border border-slate-200 shrink-0 flex items-center space-x-1"
            >
              <BookOpen className="w-3.5 h-3.5 text-navy" />
              <span>Programmes</span>
            </button>
            <button
              onClick={() => handleNavClick('admissions')}
              className="px-3 py-1.5 rounded-full bg-red-50 text-crimson border border-red-200 shrink-0"
            >
              Admissions 2026-27
            </button>
            <button
              onClick={() => handleNavClick('gallery')}
              className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 shrink-0 flex items-center space-x-1"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Archive</span>
            </button>
          </div>

          {/* Category List */}
          <div className="space-y-1.5 pt-1">
            {navMenuItems.map((item) => {
              const isExpanded = expandedMobileSection === item.id;
              const isCurrent = currentPage === item.page;

              return (
                <div key={item.id} className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50/50">
                  <div className="flex items-center justify-between">
                    {/* Main section touch area -> navigates directly to page */}
                    <button
                      onClick={() => item.page && handleNavClick(item.page)}
                      className={`flex-1 text-left px-3.5 py-3 text-xs font-bold font-mono uppercase tracking-wide flex items-center justify-between ${
                        isCurrent ? 'text-navy font-black bg-navy-surface' : 'text-slate-800 hover:text-navy'
                      }`}
                    >
                      <span className="flex items-center space-x-2">
                        {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>}
                        <span>{item.label}</span>
                      </span>
                      {item.highlight && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-crimson text-white font-mono uppercase">
                          Hot
                        </span>
                      )}
                    </button>

                    {/* Expand/Collapse Chevron Button for sub-links */}
                    {item.hasDropdown && (
                      <button
                        onClick={(e) => toggleMobileAccordion(item.id, e)}
                        aria-label={`Toggle ${item.label} sub-items`}
                        className="px-3 py-3 border-l border-slate-200 text-slate-500 hover:text-navy hover:bg-slate-100 active:bg-slate-200 touch-manipulation"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-navy" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-500" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Accordion Sub-items */}
                  {item.hasDropdown && isExpanded && (
                    <div className="bg-white border-t border-slate-200 px-3 py-2 space-y-1 animate-in fade-in duration-150">
                      {item.items.map((sub, sIdx) => (
                        <div key={sIdx}>
                          {sub.isExternal && sub.url ? (
                            <a
                              href={sub.url}
                              target="_blank"
                              rel="noreferrer"
                              className="py-2 px-2 text-xs text-slate-700 hover:text-navy flex items-center justify-between rounded hover:bg-slate-50"
                            >
                              <span className="truncate pr-2 font-medium">{sub.title}</span>
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 shrink-0 flex items-center space-x-1">
                                <span>PDF</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </span>
                            </a>
                          ) : (
                            <button
                              onClick={() => sub.page && handleNavClick(sub.page)}
                              className="w-full text-left py-2 px-2 text-xs text-slate-700 hover:text-navy hover:bg-slate-50 rounded font-medium flex items-center justify-between"
                            >
                              <span>{sub.title}</span>
                              <ChevronRight className="w-3 h-3 text-slate-400" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Contact Pill */}
          <div className="pt-2 pb-4 text-center text-[11px] text-slate-500 font-mono">
            <span>The Madura College (Autonomous) • Madurai 625 011</span>
          </div>
        </div>
      )}
    </header>
  );
};
