import React from 'react';
import { Home, Landmark, GraduationCap, Compass, Layers, PhoneCall } from 'lucide-react';
import { PageId } from '../types';

interface MobileBottomNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenQuickFinder: () => void;
  onOpenPortals: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPage,
  onNavigate,
  onOpenQuickFinder,
  onOpenPortals,
}) => {
  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      action: () => onNavigate('home'),
      isActive: currentPage === 'home',
    },
    {
      id: 'administration',
      label: 'Admin',
      icon: Landmark,
      action: () => onNavigate('administration'),
      isActive: currentPage === 'administration',
    },
    {
      id: 'programmes',
      label: 'Courses',
      icon: GraduationCap,
      action: () => onNavigate('programmes'),
      isActive: currentPage === 'programmes' || currentPage === 'academics',
    },
    {
      id: 'quick-finder',
      label: 'Sitemap',
      icon: Compass,
      action: onOpenQuickFinder,
      isActive: false,
      isSpecial: true,
    },
    {
      id: 'portals',
      label: 'Portals',
      icon: Layers,
      action: onOpenPortals,
      isActive: false,
      badge: 'COE',
    },
  ];

  return (
    <nav 
      aria-label="Mobile Navigation Bar" 
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] md:hidden transition-transform duration-200"
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1 items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={item.action}
              className={`flex flex-col items-center justify-center py-1 px-1 h-full rounded-lg transition-all active:scale-95 touch-manipulation ${
                item.isActive 
                  ? 'text-navy font-black' 
                  : item.isSpecial
                  ? 'text-amber-700 hover:text-navy'
                  : 'text-slate-600 hover:text-navy'
              }`}
            >
              <div className="relative">
                <span className={`p-1 rounded-full flex items-center justify-center transition-colors ${
                  item.isActive 
                    ? 'bg-navy text-gold shadow-sm' 
                    : item.isSpecial
                    ? 'bg-amber-100 text-navy'
                    : 'bg-transparent'
                }`}>
                  <Icon className={`w-5 h-5 ${item.isActive ? 'text-gold' : item.isSpecial ? 'text-navy' : 'currentColor'}`} />
                </span>

                {item.badge && (
                  <span className="absolute -top-1 -right-2 bg-crimson text-white text-[8px] font-mono font-bold px-1 py-0.2 rounded-full shadow-xs">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] tracking-tight mt-0.5 leading-none ${
                item.isActive ? 'font-black text-navy' : 'font-semibold'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
