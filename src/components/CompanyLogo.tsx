import React from 'react';

export type CompanyLogoId =
  | 'tvs'
  | 'tcs'
  | 'cognizant'
  | 'wipro'
  | 'infosys'
  | 'axis'
  | 'hdfc'
  | 'icici'
  | 'muthoot'
  | 'veetech'
  | 'sutherland'
  | 'focus'
  | 'zoho'
  | 'lt';

interface CompanyLogoProps {
  id: CompanyLogoId;
  className?: string;
}

/**
 * Pure visual SVG brand marks for recruiting partners (no text abbreviations or letters).
 */
export const CompanyLogo: React.FC<CompanyLogoProps> = ({ id, className = 'w-9 h-9' }) => {
  switch (id) {
    case 'tvs':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="4" width="36" height="32" rx="8" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
          {/* Dynamic racing silhouette inspired by TVS leaping steed */}
          <path
            d="M11 26C14 23 16.5 19.5 18 15.5C19.2 12.2 22.5 10.5 26 11C28 11.3 29.8 12.6 30.5 14C28.2 14.1 26.8 14.8 25.5 16C27.2 16.5 28.4 17.6 29 19C26.5 18.6 24.8 19.3 23.2 20.8C24.5 22.6 26.2 24.4 28.5 25.8L25.5 27.5C22.8 25.8 21.1 23.8 19.8 21.8C18.2 24.2 15.8 26.4 12.5 28L11 26Z"
            fill="#DC2626"
          />
          <path d="M8 29.5H32" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'tcs':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Flowing multi-color consultation ribbon swirl */}
          <path
            d="M8 24C8 14.5 15 9 23.5 11.5C18.5 12.5 15 16.8 15 22C15 26.5 18.2 29.5 22.5 30C15 31.8 8 29.2 8 24Z"
            fill="#2563EB"
          />
          <path
            d="M32 16C32 25.5 25 31 16.5 28.5C21.5 27.5 25 23.2 25 18C25 13.5 21.8 10.5 17.5 10C25 8.2 32 10.8 32 16Z"
            fill="#DB2777"
          />
          <circle cx="20" cy="20" r="3.2" fill="#F97316" />
        </svg>
      );

    case 'cognizant':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Segmented blue-to-teal geometric prism */}
          <polygon points="8,20 22,7 22,20" fill="#1D4ED8" />
          <polygon points="8,20 22,20 22,33" fill="#0284C7" />
          <polygon points="22,7 34,20 22,20" fill="#06B6D4" />
          <polygon points="22,20 34,20 22,33" fill="#1E3A8A" />
          <polygon points="15,20 22,13 29,20 22,27" fill="#FFFFFF" fillOpacity="0.88" />
        </svg>
      );

    case 'wipro':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Multi-color radial dot sunburst flower */}
          <circle cx="20" cy="20" r="4.2" fill="#0F172A" />
          <circle cx="20" cy="7.5" r="3" fill="#2563EB" />
          <circle cx="28.8" cy="11.2" r="2.8" fill="#10B981" />
          <circle cx="32.5" cy="20" r="3" fill="#F59E0B" />
          <circle cx="28.8" cy="28.8" r="2.8" fill="#EC4899" />
          <circle cx="20" cy="32.5" r="3" fill="#7C3AED" />
          <circle cx="11.2" cy="28.8" r="2.8" fill="#06B6D4" />
          <circle cx="7.5" cy="20" r="3" fill="#EF4444" />
          <circle cx="11.2" cy="11.2" r="2.8" fill="#84CC16" />
        </svg>
      );

    case 'infosys':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Dynamic cobalt orbital swoosh & digital triangle */}
          <circle cx="20" cy="20" r="15" stroke="#007CC3" strokeWidth="2.5" strokeDasharray="62 18" />
          <path d="M13 26L20 11L27 26L20 22L13 26Z" fill="#007CC3" />
          <circle cx="20" cy="8" r="2.2" fill="#0284C7" />
        </svg>
      );

    case 'axis':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Burgundy geometric ribbon pyramid */}
          <polygon points="20,6 34,32 25.5,32 20,21.5 14.5,32 6,32" fill="#97144D" />
          <polygon points="20,16 25,26 15,26" fill="#FFFFFF" />
        </svg>
      );

    case 'hdfc':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Iconic red outer square, white cross channels, and navy core */}
          <rect x="5" y="5" width="30" height="30" rx="2" fill="#ED232A" />
          <rect x="17.5" y="4" width="5" height="32" fill="#FFFFFF" />
          <rect x="4" y="17.5" width="32" height="5" fill="#FFFFFF" />
          <rect x="11" y="11" width="18" height="18" fill="#FFFFFF" />
          <rect x="14" y="14" width="12" height="12" fill="#004C8F" />
        </svg>
      );

    case 'icici':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Saffron-orange & maroon circular flame/shield emblem */}
          <circle cx="20" cy="20" r="15.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" />
          <path d="M20 8C16 13 13 17.5 13 22C13 26 16.1 29.5 20 29.5C23.9 29.5 27 26 27 22C27 17.5 24 13 20 8Z" fill="#9A3412" />
          <path d="M20 13C17.8 16.2 16.5 18.8 16.5 21.8C16.5 24.2 18.1 26 20 26C21.9 26 23.5 24.2 23.5 21.8C23.5 18.8 22.2 16.2 20 13Z" fill="#F97316" />
          <circle cx="20" cy="22" r="2.2" fill="#FEF08A" />
        </svg>
      );

    case 'muthoot':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Crimson & burnished gold dual-arch crest */}
          <path d="M20 5L33 11V21C33 28.5 27.2 33.8 20 36C12.8 33.8 7 28.5 7 21V11L20 5Z" fill="#B91C1C" />
          <path d="M20 9L29 13.2V21C29 26.2 25 30 20 31.8C15 30 11 26.2 11 21V13.2L20 9Z" fill="#FEF3C7" />
          <path d="M14 25V17.5C14 15.5 15.5 14.5 17 16L20 19.5L23 16C24.5 14.5 26 15.5 26 17.5V25H23V20.5L20 24L17 20.5V25H14Z" fill="#B91C1C" />
        </svg>
      );

    case 'veetech':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Healthcare & analytics pulse shield */}
          <rect x="5" y="5" width="30" height="30" rx="8" fill="#ECFEFF" stroke="#06B6D4" strokeWidth="1.5" />
          <path d="M8 21H14L17.5 13L21.5 27L25 18L27.5 21H32" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="25" cy="12" r="2.5" fill="#06B6D4" />
        </svg>
      );

    case 'sutherland':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Interlocking global process orbital rings */}
          <circle cx="16.5" cy="20" r="9.5" stroke="#002147" strokeWidth="3" />
          <circle cx="24" cy="20" r="9.5" stroke="#0284C7" strokeWidth="3" />
          <circle cx="20.2" cy="20" r="2.8" fill="#0EA5E9" />
        </svg>
      );

    case 'focus':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Violet & indigo aperture prism */}
          <circle cx="20" cy="20" r="14" stroke="#6D28D9" strokeWidth="2.5" />
          <circle cx="20" cy="20" r="8" stroke="#8B5CF6" strokeWidth="2.2" />
          <circle cx="20" cy="20" r="3.5" fill="#7C3AED" />
          <path d="M20 3V9M20 31V37M3 20H9M31 20H37" stroke="#6D28D9" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'zoho':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Iconic 4 colorful tilted rounded squares (no letters) */}
          <rect x="6" y="13" width="11.5" height="11.5" rx="2.5" transform="rotate(-12 6 13)" fill="#E42527" />
          <rect x="19" y="8" width="11.5" height="11.5" rx="2.5" transform="rotate(10 19 8)" fill="#089949" />
          <rect x="9" y="23" width="11.5" height="11.5" rx="2.5" transform="rotate(8 9 23)" fill="#226DB4" />
          <rect x="22" y="21" width="11.5" height="11.5" rx="2.5" transform="rotate(-10 22 21)" fill="#F9B21D" />
        </svg>
      );

    case 'lt':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Precision engineering gear & orbital arc */}
          <circle cx="20" cy="20" r="14" fill="#002147" />
          <circle cx="20" cy="20" r="9.5" stroke="#F59E0B" strokeWidth="2.2" strokeDasharray="38 14" />
          <polygon points="20,12 27.5,20 20,28 12.5,20" fill="#FBBF24" />
          <circle cx="20" cy="20" r="3.2" fill="#002147" />
        </svg>
      );
  }
};
