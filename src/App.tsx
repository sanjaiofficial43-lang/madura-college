import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AnnouncementTicker } from './components/AnnouncementTicker';
import { SearchModal } from './components/SearchModal';
import { PortalDrawer } from './components/PortalDrawer';
import { QuickPageFinderModal } from './components/QuickPageFinderModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { CollegeChatbot } from './components/CollegeChatbot';

// 21 Authentic Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { HistoryPage } from './pages/HistoryPage';
import { VisionMissionPage } from './pages/VisionMissionPage';
import { AdministrationPage } from './pages/AdministrationPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { ProgrammesPage } from './pages/ProgrammesPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { FacultyPage } from './pages/FacultyPage';
import { ResearchPage } from './pages/ResearchPage';
import { InfrastructurePage } from './pages/InfrastructurePage';
import { CampusLifePage } from './pages/CampusLifePage';
import { StudentSupportPage } from './pages/StudentSupportPage';
import { PlacementsPage } from './pages/PlacementsPage';
import { EventsNewsPage } from './pages/EventsNewsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ExaminationPage } from './pages/ExaminationPage';
import { LibraryPage } from './pages/LibraryPage';
import { AlumniPage } from './pages/AlumniPage';
import { ContactPage } from './pages/ContactPage';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPortalsOpen, setIsPortalsOpen] = useState(false);
  const [isQuickFinderOpen, setIsQuickFinderOpen] = useState(false);
  const [fontScale, setFontScale] = useState<'normal' | 'large' | 'larger'>('normal');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    scrollToTop();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    const handleScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      setShowBackToTop(y > 350);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} onOpenPortals={() => setIsPortalsOpen(true)} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'history':
        return <HistoryPage onNavigate={handleNavigate} />;
      case 'vision':
        return <VisionMissionPage onNavigate={handleNavigate} />;
      case 'administration':
        return <AdministrationPage onNavigate={handleNavigate} />;
      case 'academics':
        return <AcademicsPage onNavigate={handleNavigate} />;
      case 'departments':
        return <DepartmentsPage onNavigate={handleNavigate} />;
      case 'programmes':
        return <ProgrammesPage onNavigate={handleNavigate} />;
      case 'admissions':
        return <AdmissionsPage onNavigate={handleNavigate} />;
      case 'faculty':
        return <FacultyPage onNavigate={handleNavigate} />;
      case 'research':
        return <ResearchPage onNavigate={handleNavigate} />;
      case 'infrastructure':
        return <InfrastructurePage onNavigate={handleNavigate} />;
      case 'campus-life':
        return <CampusLifePage onNavigate={handleNavigate} />;
      case 'student-support':
        return <StudentSupportPage onNavigate={handleNavigate} />;
      case 'placements':
        return <PlacementsPage onNavigate={handleNavigate} />;
      case 'events-news':
        return <EventsNewsPage onNavigate={handleNavigate} />;
      case 'gallery':
        return <GalleryPage onNavigate={handleNavigate} />;
      case 'examination':
        return <ExaminationPage onNavigate={handleNavigate} />;
      case 'library':
        return <LibraryPage onNavigate={handleNavigate} />;
      case 'alumni':
        return <AlumniPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} onOpenPortals={() => setIsPortalsOpen(true)} />;
    }
  };

  return (
    <div className={`min-h-screen bg-surface-alt text-slate-800 flex flex-col font-sans ${
      fontScale === 'large' ? 'text-[1.05rem]' : fontScale === 'larger' ? 'text-[1.12rem]' : ''
    }`}>
      {/* 1. Official Live Notification Marquee */}
      <AnnouncementTicker onNavigate={handleNavigate} />

      {/* 2. Official Academic Navigation with Dual Logos */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPortals={() => setIsPortalsOpen(true)}
        onOpenQuickFinder={() => setIsQuickFinderOpen(true)}
      />

      {/* 3. Main Page Viewport */}
      <main className="flex-1 w-full pb-16 md:pb-0">
        {renderCurrentPage()}
      </main>

      {/* 4. Deep Navy Academic Multi-Column Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenPortals={() => setIsPortalsOpen(true)}
      />

      {/* 5. Mobile App-Style Touch Bottom Navigation Bar */}
      <MobileBottomNav
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuickFinder={() => setIsQuickFinderOpen(true)}
        onOpenPortals={() => setIsPortalsOpen(true)}
      />

      {/* 5. Global Search Modal (Cmd + K) */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* 6. Quick Access Student Portals Drawer */}
      <PortalDrawer
        isOpen={isPortalsOpen}
        onClose={() => setIsPortalsOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* 7. Quick Page Finder Modal */}
      <QuickPageFinderModal
        isOpen={isQuickFinderOpen}
        onClose={() => setIsQuickFinderOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* 7. Floating Back to Top & Accessibility Font Scaling Widget */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-20 left-4 sm:bottom-14 sm:left-4 z-40 px-3 py-2 rounded-full bg-navy hover:bg-gold hover:text-navy text-white border border-gold/50 shadow-lg text-xs font-bold flex items-center space-x-1.5 transition-all active:scale-95 touch-manipulation"
          aria-label="Scroll Back to Top"
          title="Back to Top"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Back to Top</span>
        </button>
      )}
      <aside aria-label="Accessibility controls" className="fixed bottom-4 left-4 z-40 hidden sm:flex items-center space-x-1 bg-white px-2.5 py-1.5 rounded-full border border-slate-300 text-xs text-slate-600 font-mono shadow-md">
        <span className="text-[10px] text-navy font-bold uppercase mr-1">Font:</span>
        <button
          onClick={() => setFontScale('normal')}
          className={`px-1.5 py-0.5 rounded ${fontScale === 'normal' ? 'bg-navy text-white font-bold' : 'hover:text-navy'}`}
          title="Default Font Size"
        >
          A
        </button>
        <button
          onClick={() => setFontScale('large')}
          className={`px-1.5 py-0.5 rounded font-bold ${fontScale === 'large' ? 'bg-navy text-white' : 'hover:text-navy'}`}
          title="Large Font Size"
        >
          A+
        </button>
        <button
          onClick={() => setFontScale('larger')}
          className={`px-1.5 py-0.5 rounded font-black ${fontScale === 'larger' ? 'bg-navy text-white' : 'hover:text-navy'}`}
          title="Maximum Font Size"
        >
          A++
        </button>
      </aside>
      {/* 8. Official Student Handbook 2025-26 AI Chatbot */}
      <CollegeChatbot onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
