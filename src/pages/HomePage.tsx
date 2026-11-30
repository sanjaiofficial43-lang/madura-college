import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  ArrowRight, Award, ShieldCheck, GraduationCap, 
  BookOpen, Building2, ChevronRight, ChevronLeft, ChevronUp, ChevronDown, FlaskConical, Users, 
  CheckCircle2, Calendar, Briefcase, Trophy, Clock, Download,
  ExternalLink, Sparkles, HeartHandshake, Phone, Mail, Camera, FileText
} from 'lucide-react';
import { PageId } from '../types';
import { CompanyLogo } from '../components/CompanyLogo';
import { 
  COLLEGE_INFO, COLLEGE_TIMING, THIRUKKURAL_TODAY, 
  TODAY_DAY_ORDER, LEADERSHIP, INFRASTRUCTURE_PHOTOS, INSTITUTIONAL_PILLARS,
  RECRUITERS, PROSPECTUS_LINKS, PROGRAMMES, MILESTONES 
} from '../data/collegeData';

// Pure continuous scroll-shaping curve for mobile vertical deck (reversible on upward scroll)
const getShapedMobileCourseIndex = (progress: number, total: number): number => {
  if (total <= 1) return 0;
  const clamped = Math.max(0, Math.min(1, progress));
  const scaled = clamped * (total - 1);
  const segIdx = Math.min(total - 2, Math.floor(scaled));
  const localT = scaled - segIdx;
  const dwell = 0.1;

  let easedT = 0;
  if (localT <= dwell) {
    easedT = 0;
  } else if (localT >= 1 - dwell) {
    easedT = 1;
  } else {
    const normalized = (localT - dwell) / (1 - 2 * dwell);
    easedT = normalized * normalized * (3 - 2 * normalized);
  }
  return segIdx + easedT;
};

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenPortals: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenPortals }) => {
  const [activeProgrammeTab, setActiveProgrammeTab] = useState<'UG' | 'PG' | 'Ph.D.'>('UG');
  const [selectedMilestone, setSelectedMilestone] = useState(0);

  // Scroll-pinned course slider state & refs (PC: Horizontal c633e27, Mobile: Apple-style vertical deck)
  const courseSectionRef = useRef<HTMLElement>(null);
  const courseStickyRef = useRef<HTMLDivElement>(null);
  const courseViewportRef = useRef<HTMLDivElement>(null);
  const courseTrackRef = useRef<HTMLDivElement>(null);
  const [slideOffset, setSlideOffset] = useState(0);
  const [maxSlideScroll, setMaxSlideScroll] = useState(0);
  const [mobileScrollProgress, setMobileScrollProgress] = useState(0);
  const [mobileStageHeight, setMobileStageHeight] = useState(364);
  const [stickyTopPx, setStickyTopPx] = useState(130);
  const [stickyPanelHeight, setStickyPanelHeight] = useState(0);
  const [isMobileSlider, setIsMobileSlider] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [isDraggingCourses, setIsDraggingCourses] = useState(false);
  const dragStateRef = useRef<{ startPos: number; lastPos: number }>({
    startPos: 0,
    lastPos: 0,
  });

  const filteredProgrammes = PROGRAMMES.filter(p => p.level === activeProgrammeTab);
  const totalProgrammes = filteredProgrammes.length;
  const isPinnedActive = isMobileSlider
    ? !prefersReducedMotion && totalProgrammes > 1
    : maxSlideScroll > 40;
  const scrollRunway = isPinnedActive
    ? isMobileSlider
      ? Math.max(380, (totalProgrammes - 1) * 380)
      : Math.max(700, Math.min(2000, Math.round(maxSlideScroll * 0.85)))
    : 0;

  const measureLayout = useCallback(() => {
    const mobile = window.innerWidth < 768;
    setIsMobileSlider(mobile);

    const header = document.querySelector('header');
    if (header) {
      setStickyTopPx(Math.round(header.getBoundingClientRect().height) + (mobile ? 4 : 6));
    }
    if (courseStickyRef.current) {
      setStickyPanelHeight(courseStickyRef.current.offsetHeight);
    }
    if (!courseViewportRef.current) return 0;

    if (mobile) {
      const stageH = courseViewportRef.current.clientHeight;
      if (stageH > 0) setMobileStageHeight(stageH);
      setMaxSlideScroll(0);
      return 0;
    }

    if (!courseTrackRef.current) return 0;
    const max = Math.max(0, courseTrackRef.current.scrollWidth - courseViewportRef.current.clientWidth);
    setMaxSlideScroll(max);
    return max;
  }, []);

  // Track prefers-reduced-motion preference changes dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onMotionChange);
    return () => mq.removeEventListener('change', onMotionChange);
  }, []);

  // Recalculate slider bounds, navbar offset, and sticky/stage heights on resize & tab change
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const max = measureLayout();
      setSlideOffset((prev) => Math.min(prev, max));
    });
    const handleResize = () => {
      const max = measureLayout();
      setSlideOffset((prev) => Math.min(prev, max));
    };
    window.addEventListener('resize', handleResize);
    window.visualViewport?.addEventListener('resize', handleResize);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(handleResize);
      if (courseStickyRef.current) observer.observe(courseStickyRef.current);
      if (courseViewportRef.current) observer.observe(courseViewportRef.current);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.visualViewport?.removeEventListener('resize', handleResize);
      observer?.disconnect();
    };
  }, [activeProgrammeTab, isMobileSlider, prefersReducedMotion, measureLayout]);

  // Reset slide to start of pinned runway when switching UG / PG / Ph.D. tab
  const handleTabChange = (tab: 'UG' | 'PG' | 'Ph.D.') => {
    setActiveProgrammeTab(tab);
    setSlideOffset(0);
    setMobileScrollProgress(0);
    if (courseSectionRef.current) {
      const outerRect = courseSectionRef.current.getBoundingClientRect();
      if (outerRect.top < stickyTopPx) {
        const pinStartPageY = window.scrollY + outerRect.top - stickyTopPx;
        window.scrollTo({ top: Math.max(0, pinStartPageY), behavior: 'smooth' });
      }
    }
  };

  // Synchronize course animation directly with scroll across the pinned sticky runway
  useEffect(() => {
    let ticking = false;

    const updateSlideOnScroll = () => {
      ticking = false;
      if (!courseSectionRef.current || !courseViewportRef.current) return;
      const mobile = window.innerWidth < 768;

      if (mobile) {
        if (prefersReducedMotion || totalProgrammes <= 1) {
          setMobileScrollProgress(0);
          return;
        }
        const outerRect = courseSectionRef.current.getBoundingClientRect();
        const panelH = courseStickyRef.current ? courseStickyRef.current.offsetHeight : stickyPanelHeight;
        const totalH = courseSectionRef.current.offsetHeight;
        const runway = totalH > panelH + 20 ? totalH - panelH : scrollRunway;
        if (runway <= 1) return;
        const distancePastPin = stickyTopPx - outerRect.top;
        const clampedProgress = Math.max(0, Math.min(1, distancePastPin / runway));
        setMobileScrollProgress(clampedProgress);
        return;
      }

      if (!courseTrackRef.current) return;
      const max = Math.max(0, courseTrackRef.current.scrollWidth - courseViewportRef.current.clientWidth);
      setMaxSlideScroll(max);
      if (max <= 40) {
        setSlideOffset(0);
        return;
      }

      const outerRect = courseSectionRef.current.getBoundingClientRect();
      const panelH = courseStickyRef.current ? courseStickyRef.current.offsetHeight : stickyPanelHeight;
      const totalH = courseSectionRef.current.offsetHeight;
      const runway = Math.max(1, totalH - panelH);
      const distancePastPin = stickyTopPx - outerRect.top;
      const clampedProgress = Math.max(0, Math.min(1, distancePastPin / runway));
      setSlideOffset(clampedProgress * max);
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateSlideOnScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateSlideOnScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeProgrammeTab, stickyTopPx, stickyPanelHeight, prefersReducedMotion, totalProgrammes, scrollRunway]);

  // Helper to sync manual slide jumps (desktop arrows/dots) directly with pinned scroll runway
  const jumpToSlideOffset = (targetOffset: number) => {
    const max = measureLayout();
    if (max <= 0) return;
    const clampedTarget = Math.max(0, Math.min(max, targetOffset));

    if (isPinnedActive && courseSectionRef.current && courseStickyRef.current) {
      const outerRect = courseSectionRef.current.getBoundingClientRect();
      const runway = Math.max(1, courseSectionRef.current.offsetHeight - courseStickyRef.current.offsetHeight);
      const pinStartPageY = window.scrollY + outerRect.top - stickyTopPx;
      const targetProgress = clampedTarget / max;
      const targetPageY = Math.max(0, pinStartPageY + targetProgress * runway);
      window.scrollTo({ top: targetPageY, behavior: 'smooth' });
    } else {
      setSlideOffset(clampedTarget);
    }
  };

  // Helper to scroll smoothly to a specific course on mobile vertical deck
  const jumpMobileToIndex = (targetIdx: number) => {
    if (!isPinnedActive || !courseSectionRef.current || !courseStickyRef.current || totalProgrammes <= 1) return;
    const clampedIdx = Math.max(0, Math.min(totalProgrammes - 1, targetIdx));
    const outerRect = courseSectionRef.current.getBoundingClientRect();
    const runway = Math.max(1, courseSectionRef.current.offsetHeight - courseStickyRef.current.offsetHeight);
    const pinStartPageY = window.scrollY + outerRect.top - stickyTopPx;
    const targetProgress = clampedIdx / (totalProgrammes - 1);
    const targetPageY = Math.max(0, pinStartPageY + targetProgress * runway);
    window.scrollTo({ top: targetPageY, behavior: 'smooth' });
  };

  const shapedMobileIndex = getShapedMobileCourseIndex(mobileScrollProgress, totalProgrammes);
  const activeMobileCourseIdx = Math.max(0, Math.min(totalProgrammes - 1, Math.round(shapedMobileIndex)));

  const stepSlide = (direction: 'prev' | 'next') => {
    if (isMobileSlider) {
      const nextIdx = direction === 'next' ? activeMobileCourseIdx + 1 : activeMobileCourseIdx - 1;
      jumpMobileToIndex(nextIdx);
      return;
    }
    const max = measureLayout();
    if (max <= 0) return;
    const stepSize = courseViewportRef.current
      ? Math.max(320, Math.min(450, courseViewportRef.current.clientWidth * 0.72))
      : 420;
    const nextTarget = direction === 'next' ? slideOffset + stepSize : slideOffset - stepSize;
    jumpToSlideOffset(nextTarget);
  };

  const handleCourseWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!isMobileSlider && Math.abs(e.deltaX) > Math.abs(e.deltaY) && maxSlideScroll > 40 && courseSectionRef.current && courseStickyRef.current) {
      e.preventDefault();
      const runway = Math.max(1, courseSectionRef.current.offsetHeight - courseStickyRef.current.offsetHeight);
      window.scrollBy({ top: (e.deltaX / maxSlideScroll) * runway, behavior: 'auto' });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobileSlider || maxSlideScroll <= 40) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    setIsDraggingCourses(true);
    dragStateRef.current = {
      startPos: e.clientX,
      lastPos: e.clientX,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobileSlider || !isDraggingCourses || !courseSectionRef.current || !courseStickyRef.current || maxSlideScroll <= 0) return;
    const delta = dragStateRef.current.lastPos - e.clientX;
    dragStateRef.current.lastPos = e.clientX;
    const runway = Math.max(1, courseSectionRef.current.offsetHeight - courseStickyRef.current.offsetHeight);
    window.scrollBy({ top: (delta / maxSlideScroll) * runway, behavior: 'auto' });
  };

  const handlePointerUp = () => {
    if (isDraggingCourses) {
      setIsDraggingCourses(false);
    }
  };

  const slideProgressPct = isMobileSlider
    ? Math.round(mobileScrollProgress * 100)
    : maxSlideScroll > 0
    ? Math.round((slideOffset / maxSlideScroll) * 100)
    : 100;

  const renderProgrammeCardInner = (prog: (typeof PROGRAMMES)[number], compactMobile = false) => (
    <>
      <div>
        {/* Subject-Specific Discipline Background Image */}
        <div className={`${compactMobile ? 'h-28' : 'h-36'} overflow-hidden relative border-b border-slate-200`}>
          <img
            src={prog.image}
            alt={prog.name}
            draggable={false}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/40 to-black/30"></div>

          <div className="absolute top-2 left-2.5 right-2.5 flex items-center justify-between">
            <span className="px-2 py-0.5 rounded bg-navy text-gold font-mono font-bold text-[10px] md:text-[11px] uppercase shadow-sm border border-gold/40">
              {prog.stream}
            </span>
            <span className="px-2 py-0.5 rounded bg-white/95 text-navy font-mono font-bold text-[10px] shadow-sm">
              {prog.duration}
            </span>
          </div>

          <div className="absolute bottom-2 left-2.5 right-2.5">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-gold text-navy font-black tracking-wider uppercase mb-0.5 inline-block shadow-xs">
              {prog.code}
            </span>
            <h3 className={`${compactMobile ? 'text-base' : 'text-lg'} font-bold font-display text-white drop-shadow leading-snug`}>
              {prog.name}
            </h3>
          </div>
        </div>

        <div className={`${compactMobile ? 'p-3 space-y-1.5' : 'p-4 space-y-2.5'}`}>
          <span className="text-[10px] md:text-[11px] font-mono font-bold text-navy bg-slate-100 px-2 py-0.5 rounded border border-slate-200 inline-block max-w-full truncate">
            {prog.department}
          </span>

          <p className={`${compactMobile ? 'text-[11px] leading-snug' : 'text-xs leading-relaxed'} text-slate-800 font-medium line-clamp-2`}>
            {prog.description}
          </p>

          <div className={`bg-slate-50 ${compactMobile ? 'p-1.5' : 'p-2'} rounded-lg border border-slate-200 text-xs`}>
            <span className="font-bold text-navy font-mono block text-[9px] md:text-[10px] uppercase">Eligibility:</span>
            <p className={`${compactMobile ? 'text-[10px] line-clamp-1' : 'text-[11px] line-clamp-2'} text-slate-900 font-semibold mt-0.5`}>
              {prog.eligibility}
            </p>
          </div>
        </div>
      </div>

      <div className={`${compactMobile ? 'px-3.5 py-2' : 'px-4 py-2.5'} border-t border-slate-100 flex items-center justify-between bg-slate-50/60`}>
        <span className="text-[11px] md:text-xs font-mono font-extrabold text-navy">
          {prog.seats ? `${prog.seats} Sanctioned Seats` : 'Research Quota'}
        </span>
        <button
          onClick={() => onNavigate('admissions')}
          className={`${compactMobile ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'} rounded-lg bg-navy hover:bg-gold hover:text-navy text-white font-bold font-mono uppercase transition-all shadow-xs flex items-center space-x-1`}
        >
          <span>Apply Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </>
  );

  return (
    <div className="w-full bg-surface-alt">
      {/* =========================================================================
          1. HERO BANNER (Clean, Unobstructed Heritage Building Photo - No Wordings)
      ========================================================================== */}
      <section className="w-full h-[250px] sm:h-[400px] md:h-[520px] lg:h-[600px] overflow-hidden bg-navy-dark shadow-sm border-b border-slate-200">
        <img
          src="/images/madura_college_hero.jpg"
          alt="The Madura College (Autonomous) Heritage Building"
          className="w-full h-full object-cover object-center"
        />
      </section>

      {/* =========================================================================
          2. INSTITUTIONAL ACCREDITATION & PUBLIC GATEWAYS COLUMN (Dedicated Column)
      ========================================================================== */}
      <section className="bg-navy border-b-4 border-gold shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Accreditation Details */}
          <div className="flex items-center space-x-3.5 text-center lg:text-left">
            <div className="px-3 py-1.5 rounded-lg bg-gold text-navy font-mono font-black text-xs sm:text-sm uppercase tracking-wider shadow-sm shrink-0">
              NAAC 'A' GRADE
            </div>
            <div>
              <p className="text-white font-bold text-xs sm:text-sm tracking-tight leading-snug">
                The Madura College (Autonomous) • Affiliated to Madurai Kamaraj University
              </p>
              <p className="text-[11px] sm:text-xs text-slate-300 font-medium">
                Re-accredited (4th Cycle) with 'A' Grade by NAAC • Conferred Autonomy in 1978 • Estd. 1889
              </p>
            </div>
          </div>

          {/* Quick Institutional Gateway Action Buttons (2x2 grid on mobile, flex on desktop) */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap w-full sm:w-auto gap-2 sm:gap-2.5 shrink-0">
            <button
              onClick={() => onNavigate('gallery')}
              className="px-3 py-2.5 sm:px-3.5 sm:py-2 rounded-xl bg-white/10 hover:bg-gold hover:text-navy text-white text-xs font-bold font-mono uppercase transition-all border border-white/20 flex items-center justify-center space-x-1.5 shadow-xs active:scale-95 touch-manipulation"
            >
              <Camera className="w-4 h-4 text-gold shrink-0" />
              <span>Visual Archive</span>
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="px-3 py-2.5 sm:px-3.5 sm:py-2 rounded-xl bg-white/10 hover:bg-gold hover:text-navy text-white text-xs font-bold font-mono uppercase transition-all border border-white/20 flex items-center justify-center space-x-1.5 shadow-xs active:scale-95 touch-manipulation"
            >
              <FileText className="w-4 h-4 text-gold shrink-0" />
              <span>RTI Cell</span>
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="px-3 py-2.5 sm:px-3.5 sm:py-2 rounded-xl bg-white/10 hover:bg-gold hover:text-navy text-white text-xs font-bold font-mono uppercase transition-all border border-white/20 flex items-center justify-center space-x-1.5 shadow-xs active:scale-95 touch-manipulation"
            >
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <span>Contact Us</span>
            </button>

            <button
              onClick={onOpenPortals}
              className="px-3 py-2.5 sm:px-4 sm:py-2 rounded-xl bg-gold hover:bg-gold-hover text-navy text-xs font-black font-mono uppercase transition-all shadow-md flex items-center justify-center space-x-1.5 active:scale-95 touch-manipulation"
            >
              <GraduationCap className="w-4 h-4 text-navy shrink-0" />
              <span>Student Portals</span>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. DAILY CAMPUS INFORMATION & SCHEDULE CARDS (Dedicated Section)
          (College Timing, Thought of the Day - Thirukkural, Today Order, Quick Gateways)
      ========================================================================== */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-surface-muted border-y border-slate-200">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-300 pb-3 gap-2">
            <div>
              <div className="flex items-center space-x-2">
                <span className="h-0.5 w-6 bg-gold inline-block"></span>
                <span className="text-xs font-mono uppercase font-bold text-navy tracking-wider">
                  Campus Daily Bulletin
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-extrabold text-navy mt-1">
                College Timing, Thought of the Day & Academic Order
              </h2>
            </div>
            
            {/* Quick Access Buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onNavigate('admissions')}
                className="px-4 py-2 rounded bg-gold hover:bg-gold-hover text-navy font-bold text-xs flex items-center space-x-1.5 shadow"
              >
                <span>Admissions 2026-27</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onNavigate('history')}
                className="px-4 py-2 rounded bg-white hover:bg-slate-100 text-navy font-semibold text-xs border border-slate-300 shadow-sm"
              >
                <span>Explore History</span>
              </button>
              <button
                onClick={onOpenPortals}
                className="px-4 py-2 rounded bg-navy hover:bg-navy-light text-white font-semibold text-xs shadow flex items-center space-x-1.5"
              >
                <GraduationCap className="w-3.5 h-3.5 text-gold" />
                <span>Student Gateways</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: College Timing with Bright Smart Campus Clock Tower Background */}
            <div className="relative rounded-2xl overflow-hidden shadow-md border-2 border-slate-200 group flex flex-col justify-between min-h-[330px] bg-white">
              {/* Full Background Image - Bright Technological College Campus */}
              <img
                src="/images/bulletin/bright_college_timing.jpg"
                alt="Bright Modern College Clock Tower & Campus"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Bright Translucent Light Wash so the background image is clearly visible, and words are dark */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/85 to-white/70 backdrop-blur-[1px]"></div>
              
              <div className="relative z-10 p-5 flex flex-col justify-between h-full space-y-4">
                <div>
                  <div className="flex items-center justify-between pb-2.5 border-b border-navy/15">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-navy flex items-center space-x-1.5">
                      <Clock className="w-4 h-4 text-gold-dark" />
                      <span>College Timing</span>
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-navy text-gold font-bold shadow-xs">
                      OFFICIAL
                    </span>
                  </div>

                  <div className="mt-3.5 space-y-2.5">
                    <div className="flex justify-between items-center text-xs sm:text-sm bg-white/90 p-3 rounded-lg border border-slate-200/90 shadow-xs">
                      <span className="font-bold text-slate-800">Regular (Aided) Stream:</span>
                      <span className="font-mono font-black text-navy text-sm sm:text-base">{COLLEGE_TIMING.aided}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm bg-white/90 p-3 rounded-lg border border-slate-200/90 shadow-xs">
                      <span className="font-bold text-slate-800">Self-Financed (SF) Stream:</span>
                      <span className="font-mono font-black text-navy text-sm sm:text-base">{COLLEGE_TIMING.sf}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-navy/15 text-[11px] text-slate-700 font-semibold flex items-center justify-between">
                  <span>{COLLEGE_TIMING.workingDays}</span>
                  <span className="text-[10px] font-mono text-navy uppercase font-bold bg-amber-100/90 px-2 py-0.5 rounded border border-amber-300/80">
                    6-Day Cycle
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2: Thought of the Day with Bright Sunlit Library & Thiruvalluvar Background */}
            <div className="relative rounded-2xl overflow-hidden shadow-md border-2 border-slate-200 group flex flex-col justify-between min-h-[330px] bg-white">
              <img
                src="/images/bulletin/bright_thirukkural.jpg"
                alt="Bright Sunlit College Library Atrium with Thiruvalluvar"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-50/95 via-white/85 to-white/70 backdrop-blur-[1px]"></div>

              <div className="relative z-10 p-5 flex flex-col justify-between h-full space-y-3">
                <div>
                  <div className="flex items-center justify-between pb-2.5 border-b border-navy/15">
                    <span className="text-xs font-mono font-bold text-navy uppercase tracking-wider flex items-center space-x-1.5">
                      <BookOpen className="w-4 h-4 text-gold-dark" />
                      <span>Thought of the Day (குறள்)</span>
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold border border-amber-300 shadow-xs">
                      குறள் {THIRUKKURAL_TODAY.kuralNo}
                    </span>
                  </div>

                  <div className="mt-3 bg-white/90 p-3 rounded-lg border border-amber-200/90 shadow-xs">
                    <p className="text-xs sm:text-sm font-serif font-bold text-navy leading-relaxed italic">
                      "{THIRUKKURAL_TODAY.tamil}"
                    </p>
                  </div>

                  <p className="mt-2.5 text-xs text-slate-800 font-medium leading-relaxed bg-white/80 p-2.5 rounded-lg border border-slate-200/80 shadow-xs">
                    {THIRUKKURAL_TODAY.explanation}
                  </p>
                </div>

                <div className="pt-2 border-t border-navy/15 text-[11px] font-mono font-bold text-navy flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-gold-dark"></span>
                  <span>Tamil Heritage & Moral Ethics</span>
                </div>
              </div>
            </div>

            {/* Card 3: Today's Day Order with Bright Technological Learning Hub Background */}
            <div className="relative rounded-2xl overflow-hidden shadow-md border-2 border-slate-200 group flex flex-col justify-between min-h-[330px] bg-white">
              <img
                src="/images/bulletin/bright_day_order.jpg"
                alt="High-Tech College Interactive Learning Hub & Timetable"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-50/95 via-white/85 to-white/70 backdrop-blur-[1px]"></div>

              <div className="relative z-10 p-5 flex flex-col justify-between h-full space-y-4">
                <div>
                  <div className="flex items-center justify-between pb-2.5 border-b border-navy/15">
                    <span className="text-xs font-mono font-bold text-navy uppercase tracking-wider flex items-center space-x-1.5">
                      <Calendar className="w-4 h-4 text-gold-dark" />
                      <span>Academic Day Order</span>
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-600 text-white font-mono shadow-xs">
                      ACTIVE
                    </span>
                  </div>

                  <div className="mt-3.5 bg-white/90 p-3.5 rounded-lg border border-blue-200/90 shadow-xs">
                    <span className="text-2xl sm:text-3xl font-display font-black text-navy block">
                      {TODAY_DAY_ORDER.dayOrder}
                    </span>
                    <p className="text-xs text-slate-700 mt-1 font-bold">
                      {TODAY_DAY_ORDER.session}
                    </p>
                    <p className="text-[11px] text-emerald-700 mt-1.5 font-mono font-bold flex items-center space-x-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                      <span>{TODAY_DAY_ORDER.status}</span>
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-navy/15 flex items-center justify-between text-xs">
                  <button
                    onClick={() => onNavigate('examination')}
                    className="text-navy hover:text-gold-dark text-xs font-bold font-mono uppercase flex items-center space-x-1"
                  >
                    <span>View Examination Schedule</span>
                    <ChevronRight className="w-3.5 h-3.5 text-gold-dark" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. CAMPUS INFRASTRUCTURE & FACILITIES (Actual Official Photos)
      ========================================================================== */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="h-0.5 w-6 bg-gold inline-block"></span>
              <span className="text-xs font-mono uppercase font-bold text-navy tracking-wider">
                130+ Acres Campus Infrastructure
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-navy mt-1">
              Campus Blocks, Labs & Facilities
            </h2>
          </div>
          <button
            onClick={() => onNavigate('infrastructure')}
            className="mt-3 md:mt-0 text-xs font-bold text-navy hover:text-navy-light flex items-center space-x-1 uppercase font-mono"
          >
            <span>View All Infrastructure</span>
            <ChevronRight className="w-4 h-4 text-gold" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INFRASTRUCTURE_PHOTOS.map((infra, idx) => (
            <div key={idx} className="clean-card overflow-hidden group flex flex-col justify-between border border-slate-200 hover:border-gold hover:shadow-md transition-all">
              <div>
                <div className="h-52 overflow-hidden relative">
                  <img
                    src={infra.image}
                    alt={infra.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"></div>
                  <span className="absolute bottom-3 left-3 right-3 text-white font-bold text-sm drop-shadow leading-snug">
                    {infra.title}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {infra.desc}
                  </p>
                </div>
              </div>
              <div className="p-4 pt-0">
                <button
                  onClick={() => onNavigate('infrastructure')}
                  className="text-xs font-bold text-navy hover:text-gold-dark flex items-center space-x-1.5 font-mono uppercase"
                >
                  <span>Explore Facility</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          5. SPECIAL INSTITUTIONAL PILLARS & CELLS (Official Emblems)
      ========================================================================== */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-surface-muted border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-1.5">
            <span className="text-xs font-mono font-bold uppercase text-navy tracking-widest">
              Institutional Framework
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-navy">
              Special Institutional Cells & Pillars
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Upholding governance, environmental conservation, student welfare and standard quality protocols.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
            {INSTITUTIONAL_PILLARS.map((p, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start space-x-3.5 hover:border-gold transition-colors">
                <img 
                  src={p.icon} 
                  alt={p.name} 
                  className="w-10 h-10 object-contain shrink-0 mt-0.5"
                />
                <div>
                  <h4 className="text-sm font-bold text-navy">{p.name}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. ACADEMIC PROGRAMMES EXPLORER (PC: Horizontal Left, Mobile: Apple Vertical Scroll Deck)
      ========================================================================== */}
      <section
        ref={courseSectionRef}
        style={
          isPinnedActive && stickyPanelHeight > 0
            ? { height: `${stickyPanelHeight + scrollRunway}px` }
            : undefined
        }
        className="w-full relative"
      >
        <div
          ref={courseStickyRef}
          style={isPinnedActive ? { top: `${stickyTopPx}px` } : undefined}
          className={`${isPinnedActive ? 'sticky z-20 bg-surface-alt' : ''} py-2.5 md:py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto`}
        >
          <div className="text-center max-w-2xl mx-auto mb-2.5 md:mb-4 space-y-1">
            <span className="text-[11px] sm:text-xs font-mono font-bold uppercase text-navy tracking-widest">
              Degree Curriculum & Syllabi
            </span>
            <h2 className="text-lg sm:text-3xl font-display font-extrabold text-navy leading-tight">
              Undergraduate, Postgraduate & Ph.D. Courses
            </h2>
            <p className="text-[11px] sm:text-sm text-slate-600 hidden sm:block">
              Choice Based Credit System (CBCS) across 22 departments in Aided and Self-Financed streams.
            </p>

            <div className="inline-flex p-1 rounded-lg bg-slate-200 mt-1.5">
              {(['UG', 'PG', 'Ph.D.'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className={`px-3 sm:px-5 py-1 sm:py-1.5 rounded-md text-[11px] sm:text-xs font-bold transition-all ${
                    activeProgrammeTab === tab
                      ? 'bg-navy text-white shadow'
                      : 'text-slate-700 hover:text-navy'
                  }`}
                >
                  {tab === 'UG' ? 'Undergraduate (UG)' : tab === 'PG' ? 'Postgraduate (PG)' : 'Doctoral (Ph.D.)'}
                </button>
              ))}
            </div>
          </div>

          {/* Slider Status & Manual Navigation Controls */}
          <div className="flex items-center justify-between gap-2 mb-2 md:mb-3 px-1">
            <div className="flex items-center space-x-2 text-[11px] sm:text-xs text-slate-600 font-medium">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-navy-surface text-navy font-bold border border-navy/15">
                {isMobileSlider && isPinnedActive
                  ? `${String(activeMobileCourseIdx + 1).padStart(2, '0')} / ${String(totalProgrammes).padStart(2, '0')} • ${activeProgrammeTab}`
                  : `${totalProgrammes} ${activeProgrammeTab} Courses`}
              </span>
              <span className="hidden sm:inline">
                {isPinnedActive
                  ? isMobileSlider
                    ? 'Scroll to glide courses bottom-to-top'
                    : 'Scroll down to glide through every course, or drag / use arrows'
                  : 'Showing all programmes in this level'}
              </span>
              <span className="sm:hidden">
                {isPinnedActive
                  ? 'Scroll ↑↓'
                  : prefersReducedMotion
                  ? 'Reduced motion'
                  : ''}
              </span>
            </div>

            {isPinnedActive && (
              <div className="flex items-center space-x-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => stepSlide('prev')}
                  disabled={isMobileSlider ? mobileScrollProgress <= 0.005 : slideOffset <= 2}
                  aria-label="Previous course slide"
                  className={`p-1.5 rounded-full border transition-all ${
                    (isMobileSlider ? mobileScrollProgress <= 0.005 : slideOffset <= 2)
                      ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                      : 'bg-white text-navy border-slate-300 hover:bg-navy hover:text-white hover:border-navy shadow-xs active:scale-95'
                  }`}
                >
                  {isMobileSlider ? <ChevronUp className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide('next')}
                  disabled={isMobileSlider ? mobileScrollProgress >= 0.995 : slideOffset >= maxSlideScroll - 2}
                  aria-label="Next course slide"
                  className={`p-1.5 rounded-full border transition-all ${
                    (isMobileSlider ? mobileScrollProgress >= 0.995 : slideOffset >= maxSlideScroll - 2)
                      ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                      : 'bg-white text-navy border-slate-300 hover:bg-navy hover:text-white hover:border-navy shadow-xs active:scale-95'
                  }`}
                >
                  {isMobileSlider ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              </div>
            )}
          </div>

          {/* Mobile: Apple-style Bottom-to-Top Pinned Vertical Deck (Reduced-Motion: static vertical stack) */}
          {isMobileSlider ? (
            prefersReducedMotion ? (
              <div ref={courseViewportRef} className="flex flex-col gap-4 py-1">
                {filteredProgrammes.map((prog) => (
                  <div
                    key={prog.id}
                    className="w-full overflow-hidden rounded-2xl border-2 border-slate-200 flex flex-col justify-between bg-white shadow-sm"
                  >
                    {renderProgrammeCardInner(prog, true)}
                  </div>
                ))}
              </div>
            ) : (
              <div
                ref={courseViewportRef}
                className="relative overflow-hidden h-[clamp(320px,46dvh,388px)] touch-pan-y select-none"
              >
                {/* Top & bottom portal edge feathers */}
                <div className="pointer-events-none absolute top-0 left-0 right-0 h-5 bg-gradient-to-b from-surface-alt to-transparent z-40" />
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-5 bg-gradient-to-t from-surface-alt to-transparent z-40" />

                {filteredProgrammes.map((prog, idx) => {
                  const rel = idx - shapedMobileIndex;
                  const absRel = Math.abs(rel);
                  const isCardVisible = absRel < 1.06;
                  const stageTravelPx = mobileStageHeight + 28;
                  const cardY = rel * stageTravelPx;
                  const cardOpacity =
                    absRel <= 0.55 ? 1 : Math.max(0, 1 - (absRel - 0.55) / 0.45);
                  const isCenteredFocus = absRel < 0.16;

                  return (
                    <div
                      key={prog.id}
                      style={{
                        transform: `translate3d(0, calc(-50% + ${cardY.toFixed(2)}px), 0)`,
                        opacity: cardOpacity,
                        zIndex: Math.round(30 - absRel * 10),
                        visibility: isCardVisible ? 'visible' : 'hidden',
                        pointerEvents: absRel < 0.3 ? 'auto' : 'none',
                        willChange: isCardVisible ? 'transform, opacity' : 'auto',
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                      }}
                      className={`absolute inset-x-0 top-1/2 overflow-hidden rounded-2xl border-2 flex flex-col justify-between bg-white group ${
                        isCenteredFocus
                          ? 'border-gold shadow-xl'
                          : 'border-slate-200 shadow-md'
                      }`}
                    >
                      {renderProgrammeCardInner(prog, true)}
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            /* Desktop (md+): Exact preserved horizontal scroll-pinned marquee */
            <div
              ref={courseViewportRef}
              onWheel={handleCourseWheel}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className={`relative overflow-hidden py-1 select-none ${
                isPinnedActive ? (isDraggingCourses ? 'cursor-grabbing' : 'cursor-grab') : ''
              }`}
            >
              <div
                ref={courseTrackRef}
                style={{
                  transform: `translate3d(-${slideOffset}px, 0, 0)`,
                }}
                className={`flex flex-row gap-6 will-change-transform ${
                  isDraggingCourses ? 'transition-none' : 'transition-transform duration-150 ease-out'
                }`}
              >
                {filteredProgrammes.map((prog) => (
                  <div
                    key={prog.id}
                    className="w-[370px] lg:w-[425px] h-auto shrink-0 clean-card overflow-hidden rounded-2xl border-2 border-slate-200 hover:border-gold hover:shadow-xl transition-all duration-300 flex flex-col justify-between group bg-white"
                  >
                    {renderProgrammeCardInner(prog, false)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Scroll-Synced Progress Track & Clickable Slide Dots */}
          {isPinnedActive && (
            <div className="mt-2 md:mt-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 px-1">
              <div className="w-full sm:flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  style={{ width: `${Math.max(8, slideProgressPct)}%` }}
                  className={`h-full rounded-full bg-gradient-to-r from-navy via-navy-light to-gold ${
                    isMobileSlider ? '' : 'transition-all duration-150'
                  }`}
                />
              </div>
              <div className="flex items-center space-x-1.5 shrink-0">
                {filteredProgrammes.map((prog, idx) => {
                  const activeIdx = isMobileSlider
                    ? activeMobileCourseIdx
                    : totalProgrammes > 1
                    ? Math.round((slideOffset / maxSlideScroll) * (totalProgrammes - 1))
                    : 0;
                  const targetPos =
                    totalProgrammes > 1 ? (idx / (totalProgrammes - 1)) * maxSlideScroll : 0;

                  return (
                    <button
                      key={prog.id}
                      type="button"
                      onClick={() =>
                        isMobileSlider ? jumpMobileToIndex(idx) : jumpToSlideOffset(targetPos)
                      }
                      aria-label={`Slide to ${prog.name}`}
                      className={`h-2 rounded-full transition-all ${
                        activeIdx === idx ? 'w-6 bg-navy' : 'w-2 bg-slate-300 hover:bg-gold'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-2 md:mt-4 text-center">
            <button
              onClick={() => onNavigate('programmes')}
              className="px-5 md:px-6 py-2 rounded bg-navy hover:bg-navy-light text-white text-xs font-bold transition-all shadow"
            >
              View Complete Syllabus & Courses Catalog
            </button>
          </div>
        </div>
      </section>


      {/* =========================================================================
          8. CORPORATE RECRUITERS INFINITE LOOP MARQUEE
      ========================================================================== */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 border-b border-slate-200 pb-4 gap-2">
          <div>
            <div className="flex items-center space-x-2">
              <span className="h-0.5 w-6 bg-gold inline-block"></span>
              <span className="text-xs font-mono uppercase font-bold text-navy tracking-wider">
                Career & Placement Cell
              </span>
            </div>
            <h2 className="text-2xl font-display font-extrabold text-navy mt-1">
              Our Premier Recruiting Partners
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Over 400+ students placed annually with leading IT, banking, and industrial corporates.
            </p>
          </div>
          <button
            onClick={() => onNavigate('placements')}
            className="text-xs font-bold text-navy hover:text-gold-dark uppercase font-mono flex items-center space-x-1 shrink-0"
          >
            <span>Full Placement Cell Report</span>
            <ChevronRight className="w-4 h-4 text-gold" />
          </button>
        </div>

        {/* Infinite Loop Motion Container with Left/Right Soft Fade Masks */}
        <div className="relative py-2 space-y-4">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-surface to-transparent z-10"></div>
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-surface to-transparent z-10"></div>

          {/* Row 1: Forward Infinite Loop Rotation */}
          <div className="flex overflow-hidden select-none">
            <div className="flex space-x-4 animate-marquee shrink-0">
              {[...RECRUITERS.slice(0, 7), ...RECRUITERS.slice(0, 7), ...RECRUITERS.slice(0, 7)].map((recruiter, idx) => (
                <div
                  key={`r1-${idx}`}
                  className="w-64 sm:w-72 bg-white rounded-xl p-3.5 border border-slate-200 shadow-xs hover:shadow-md hover:border-gold transition-all flex items-center space-x-3 group cursor-pointer"
                  onClick={() => onNavigate('placements')}
                >
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform">
                    <CompanyLogo id={recruiter.id} className="w-9 h-9" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-600">
                        {recruiter.tier}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    </div>
                    <h4 className="font-bold text-sm text-navy truncate mt-0.5 group-hover:text-gold-dark transition-colors">
                      {recruiter.name}
                    </h4>
                    <p className="text-[11px] text-slate-600 truncate mt-0.5">
                      {recruiter.sector}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Reverse Infinite Loop Rotation */}
          <div className="flex overflow-hidden select-none">
            <div className="flex space-x-4 animate-marquee-reverse shrink-0">
              {[...RECRUITERS.slice(7), ...RECRUITERS.slice(7), ...RECRUITERS.slice(7)].map((recruiter, idx) => (
                <div
                  key={`r2-${idx}`}
                  className="w-64 sm:w-72 bg-white rounded-xl p-3.5 border border-slate-200 shadow-xs hover:shadow-md hover:border-gold transition-all flex items-center space-x-3 group cursor-pointer"
                  onClick={() => onNavigate('placements')}
                >
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform">
                    <CompanyLogo id={recruiter.id} className="w-9 h-9" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-600">
                        {recruiter.tier}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    </div>
                    <h4 className="font-bold text-sm text-navy truncate mt-0.5 group-hover:text-gold-dark transition-colors">
                      {recruiter.name}
                    </h4>
                    <p className="text-[11px] text-slate-600 truncate mt-0.5">
                      {recruiter.sector}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 text-center">
          <span className="text-[11px] font-mono text-slate-400">
            • Continuous Active Corporate Campus Drive Network • Hover over any partner to inspect •
          </span>
        </div>
      </section>

      {/* =========================================================================
          9. OFFICIAL ADMISSIONS & PROSPECTUS CALLOUT
      ========================================================================== */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-navy text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs font-mono font-bold text-gold uppercase tracking-wider">
              Admissions Open for Academic Year 2026-2027
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
              Download Official Prospectus & Apply Online
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Get the complete syllabi, fee structures, scholarship information and admission guidelines.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={PROSPECTUS_LINKS.ug}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded bg-gold hover:bg-gold-hover text-navy font-bold text-xs flex items-center space-x-1.5 shadow"
            >
              <Download className="w-4 h-4" />
              <span>UG Prospectus (PDF)</span>
            </a>
            <a
              href={PROSPECTUS_LINKS.pg}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded bg-navy-light hover:bg-navy-deep text-white border border-slate-600 font-bold text-xs flex items-center space-x-1.5"
            >
              <Download className="w-4 h-4 text-gold" />
              <span>PG Prospectus (PDF)</span>
            </a>
            <button
              onClick={() => onNavigate('admissions')}
              className="px-4 py-2.5 rounded bg-crimson hover:bg-red-700 text-white font-bold text-xs"
            >
              Online Enquiry
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
