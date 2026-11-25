export interface Milestone {
  year: string;
  title: string;
  description: string;
  significance: string;
  category: 'origin' | 'academic' | 'autonomy' | 'infrastructure' | 'research';
}

export interface Programme {
  id: string;
  code: string;
  name: string;
  level: 'UG' | 'PG' | 'Ph.D.' | 'Diploma';
  stream: 'Aided' | 'Self-Finance';
  duration: string;
  department: string;
  eligibility: string;
  seats?: number;
  description: string;
  highlights: string[];
  image?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  established: number;
  stream: 'Arts & Humanities' | 'Sciences' | 'Commerce' | 'Languages';
  headOfDepartment: string;
  programmesOffered: string[];
  facultyCount: number;
  researchFocus: string;
  labFacilities?: string[];
  description: string;
}

export interface ResearchCenter {
  name: string;
  department: string;
  thrustAreas: string[];
  recognizedGuides: number;
  scholarsCount: number;
  majorFunders: string[];
  equipment: string[];
}

export interface Announcement {
  id: string;
  date: string;
  title: string;
  category: 'Examination' | 'Admission' | 'Research' | 'Campus' | 'Urgent';
  link?: string;
  badge?: string;
  summary: string;
  isImportant?: boolean;
}

export interface PlacementStatistic {
  year: string;
  offers: number;
  topPackage: string;
  averagePackage: string;
  participatingCompanies: number;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  qualification: string;
  experienceYears: number;
  specialization: string;
  researchGuide: boolean;
  email: string;
}

export interface Facility {
  id: string;
  name: string;
  category: 'Academic' | 'Research' | 'Sports' | 'Amenity';
  tagline: string;
  description: string;
  features: string[];
  stats: string;
}

export type PageId =
  | 'home'
  | 'about'
  | 'history'
  | 'vision'
  | 'administration'
  | 'academics'
  | 'departments'
  | 'programmes'
  | 'admissions'
  | 'faculty'
  | 'research'
  | 'infrastructure'
  | 'campus-life'
  | 'student-support'
  | 'placements'
  | 'events-news'
  | 'gallery'
  | 'examination'
  | 'library'
  | 'alumni'
  | 'contact';
