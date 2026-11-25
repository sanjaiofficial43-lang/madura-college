import { PageId } from '../types';

export interface SitemapItem {
  title: string;
  page?: PageId;
  url?: string;
  isExternal?: boolean;
}

export interface SitemapSection {
  id: string;
  title: string;
  page: PageId;
  highlight?: boolean;
  items: SitemapItem[];
}

export const OFFICIAL_SITEMAP: SitemapSection[] = [
  {
    id: 'about',
    title: 'About Us',
    page: 'about',
    items: [
      { title: 'History of the College', page: 'history' },
      { title: 'Milestones Archive', page: 'history' },
      { title: 'Coat of Arms & Emblem', page: 'about' },
      { title: 'College Prayer', page: 'about' },
      { title: 'Vision, Mission & Motto', page: 'vision' },
      { title: 'Core Values & Quality Statement', page: 'vision' },
      { title: 'UGC 2(f) & 12B Status (PDF)', url: 'https://www.maduracollege.edu.in/12-4-2f.pdf', isExternal: true },
      { title: 'NAAC Re-accreditation (Cycle 1-4)', page: 'about' },
      { title: 'Institutional Perspective Plan (PDF)', url: 'https://www.maduracollege.edu.in/Perspective%20Plan.pdf', isExternal: true },
      { title: 'Annual Reports', page: 'about' },
      { title: 'UGC Autonomous Colleges Regulations (PDF)', url: 'https://www.maduracollege.edu.in/bpuplds/AUTONOMOUS-COLLEGES-REGULATIONS.pdf', isExternal: true },
      { title: 'University Affiliation (PDF)', url: 'https://www.maduracollege.edu.in/bpuplds/UNIVERSITY-AFFILIATION.pdf', isExternal: true },
      { title: 'Memorandum of Association (PDF)', url: 'https://www.maduracollege.edu.in/bpuplds/MEMORANDUM-OF-ASSOCIATION.pdf', isExternal: true },
      { title: 'Certificate of Incorporation (PDF)', url: 'https://www.maduracollege.edu.in/bpuplds/CERTIFICATE-OF%20IN-CORPORATION.pdf', isExternal: true },
      { title: 'The Tamil Nadu Private Colleges Act (PDF)', url: 'https://www.maduracollege.edu.in/bpuplds/THE-TAMILNADU-PRIVATE-COLLEGES-ACT.pdf', isExternal: true },
      { title: 'Annual Accounts (PDF)', url: 'https://www.maduracollege.edu.in/ANNUAL-ACCOUNTS.pdf', isExternal: true }
    ]
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    page: 'infrastructure',
    items: [
      { title: 'Academic Blocks & Quadrangle', page: 'infrastructure' },
      { title: 'Dr. A.P.J. Abdul Kalam Auditorium', page: 'infrastructure' },
      { title: 'DST-FIST Supported Laboratories', page: 'infrastructure' },
      { title: 'Next-Gen Smart Classrooms', page: 'infrastructure' },
      { title: 'Campus Amenities & Green Quadrangle', page: 'infrastructure' }
    ]
  },
  {
    id: 'administration',
    title: 'Administration',
    page: 'administration',
    items: [
      { title: 'The Madura College Board (Management)', page: 'administration' },
      { title: 'Principal\'s Desk (Dr. A. Xavier)', page: 'administration' },
      { title: 'Chief Co-ordinator', page: 'administration' },
      { title: 'Controller of Examinations (COE)', page: 'examination' },
      { title: 'IQAC Co-ordinator', page: 'administration' },
      { title: 'Dean of Academics & Research', page: 'administration' },
      { title: 'Administrative Staff (Aided & SF Streams)', page: 'administration' },
      { title: 'Governing Body & Finance Committee', page: 'administration' },
      { title: 'Academic Council & Board of Studies', page: 'administration' },
      { title: 'Non-Statutory Bodies & Organogram', page: 'administration' }
    ]
  },
  {
    id: 'academics',
    title: 'Academics',
    page: 'academics',
    items: [
      { title: 'Programmes Offered (UG, PG, Ph.D.)', page: 'programmes' },
      { title: 'Value Added Courses (VAC)', page: 'academics' },
      { title: 'Programme Outcomes (PO & PSO)', page: 'academics' },
      { title: 'Course Outcomes (CO)', page: 'academics' },
      { title: 'CBCS Curriculum Architecture', page: 'academics' },
      { title: 'Academic Departments (22)', page: 'departments' },
      { title: 'Faculty Directory', page: 'faculty' },
      { title: 'Student Handbook & Academic Calendar', page: 'academics' },
      { title: 'Statutes - Academics (PDF)', url: 'https://www.maduracollege.edu.in/Statutes-Academics.pdf', isExternal: true },
      { title: 'Statutes - Examinations (PDF)', url: 'https://www.maduracollege.edu.in/Statutes-Examinations.pdf', isExternal: true },
      { title: 'Academic Collaborations', page: 'academics' }
    ]
  },
  {
    id: 'admissions',
    title: 'Admission',
    page: 'admissions',
    items: [
      { title: 'Online Admission Procedure & Guidelines', page: 'admissions' },
      { title: 'Prospectus UG (PDF)', url: 'https://www.maduracollege.edu.in/bpuplds/PROSPECTUS-UG.pdf', isExternal: true },
      { title: 'Prospectus PG (PDF)', url: 'https://www.maduracollege.edu.in/bpuplds/PROSPECTUS-PG.pdf', isExternal: true },
      { title: 'College Fee Structure', page: 'admissions' },
      { title: 'Reservation Roster Certificate (PDF)', url: 'https://www.maduracollege.edu.in/bpuplds/RESERVATION-ROSTER-CERTIFICATE.pdf', isExternal: true }
    ]
  },
  {
    id: 'student-support',
    title: 'Student Support',
    page: 'student-support',
    items: [
      { title: 'Campus Life & Student Activities', page: 'campus-life' },
      { title: 'Sports Facilities & Athletic Grounds', page: 'campus-life' },
      { title: 'National Service Scheme (NSS)', page: 'campus-life' },
      { title: 'National Cadet Corps (NCC)', page: 'campus-life' },
      { title: 'Unnat Bharat Abhiyan & Youth Red Cross', page: 'campus-life' },
      { title: 'Career Development & Placement Cell', page: 'placements' },
      { title: 'Health Facilities (eSanjeevani & Doctor on Call)', page: 'student-support' },
      { title: 'Facilities for Differently-Abled (PDF)', url: 'https://www.maduracollege.edu.in/Facilities-for-differently-abled.pdf', isExternal: true },
      { title: 'Scholarships & Endowments', page: 'student-support' }
    ]
  },
  {
    id: 'research',
    title: 'Research',
    page: 'research',
    items: [
      { title: 'Institutional Research Policy', page: 'research' },
      { title: 'Recognized Research Centres (9 Departments)', page: 'research' },
      { title: 'Research Guides & Supervisors', page: 'research' },
      { title: 'DST-FIST Research Facilities', page: 'research' },
      { title: 'Ph.D. Scholars Roster', page: 'research' },
      { title: 'Sponsored Research Projects', page: 'research' },
      { title: 'Research & Book Publications', page: 'research' },
      { title: 'IRINS Faculty Research Portal', url: 'https://maduracollege.irins.org/', isExternal: true },
      { title: 'Internal Quality Assurance Cell (IQAC)', page: 'research' }
    ]
  },
  {
    id: 'examination',
    title: 'Examination (COE)',
    page: 'examination',
    highlight: true,
    items: [
      { title: 'Autonomous Examination System', page: 'examination' },
      { title: 'Semester Examination Time Table', page: 'examination' },
      { title: 'Autonomous Syllabi Archive', page: 'examination' },
      { title: 'Official COE Circulars & Notifications', page: 'examination' },
      { title: 'Semester Results Gateway', page: 'examination' },
      { title: 'Results of Revaluation', page: 'examination' },
      { title: 'Examination Fees Schedule', page: 'examination' }
    ]
  },
  {
    id: 'library',
    title: 'Library',
    page: 'library',
    items: [
      { title: 'Dr. S. Radhakrishnan Central Digital Library', page: 'library' },
      { title: '1,00,000+ Print & Digital Volumes', page: 'library' },
      { title: 'INFLIBNET N-LIST & DELNET Gateway', page: 'library' },
      { title: 'Research Cubicles & E-Resources', page: 'library' }
    ]
  },
  {
    id: 'alumni',
    title: 'Alumni',
    page: 'alumni',
    items: [
      { title: 'The Madura College Alumni Association', page: 'alumni' },
      { title: 'Distinguished Alumni Hall of Fame', page: 'alumni' },
      { title: 'Global Alumni Registration Portal', page: 'alumni' }
    ]
  },
  {
    id: 'contact',
    title: 'Contact Us',
    page: 'contact',
    items: [
      { title: 'Campus Directory & Helpdesk', page: 'contact' },
      { title: 'RTI Cell & Public Information Officers', page: 'contact' },
      { title: 'Interactive Campus Location Map', page: 'contact' }
    ]
  }
];
