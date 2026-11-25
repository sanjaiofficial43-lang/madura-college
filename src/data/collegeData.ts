import { Milestone, Programme, Department, Announcement, PlacementStatistic, FacultyMember, Facility } from '../types';

export const COLLEGE_INFO = {
  name: "The Madura College",
  tamilName: "மதுரைக் கல்லூரி",
  status: "Autonomous Institution affiliated to Madurai Kamaraj University",
  accreditation: "Re-accredited (4th Cycle) with 'A' Grade by NAAC",
  establishedYear: 1889,
  originYear: 1856,
  autonomyYear: 1978,
  mottoSanskrit: "विद्या प्रविण शोभते",
  mottoEnglish: "Learning Shines with Righteousness & Competence",
  location: "Vidya Nagar, T.P.K. Road, Madurai - 625 011, Tamil Nadu, India",
  phone: "+91 452 2672049, +91 452 2672494",
  email: "info@maduracollege.edu.in",
  principalEmail: "principal@maduracollege.edu.in",
  coeEmail: "coe@maduracollege.edu.in",
  campusArea: "130+ Acres",
  totalStudents: "6,500+",
  totalFaculty: "220+",
  departmentsCount: 22,
  researchCentresCount: 9,
  libraryVolumes: "1,10,000+",
  logos: {
    primary: "https://www.maduracollege.edu.in/images/newlogo.png",
    secondary: "https://www.maduracollege.edu.in/images/logo-rght.png",
    rti: "https://www.maduracollege.edu.in/images/rti-icon.png"
  }
};

export const HERO_SLIDES = [
  {
    image: "https://www.maduracollege.edu.in/homeimages/IMG_5547.jpg",
    title: "135+ Years of Heritage & Excellence",
    subtitle: "Shaping leaders, scholars and innovators since 1889 at Vidya Nagar, Madurai",
    category: "Institutional Heritage"
  },
  {
    image: "https://www.maduracollege.edu.in/homeimages/imag-6666565.jpg",
    title: "World-Class Academic Faculty & Mentors",
    subtitle: "220+ distinguished professors and researchers across 22 departments",
    category: "Academic Eminence"
  },
  {
    image: "https://www.maduracollege.edu.in/homeimages/pulari.jpg",
    title: "Pulari Cultural Gala & Fine Arts",
    subtitle: "Fostering cultural aesthetics, Tamil literature and student talents",
    category: "Vibrant Campus Life"
  },
  {
    image: "https://www.maduracollege.edu.in/homeimages/analday.jpg",
    title: "Annual Day & Academic Accolades",
    subtitle: "Celebrating student achievements, sports medals and doctoral research",
    category: "Celebrations & Honors"
  },
  {
    image: "https://www.maduracollege.edu.in/homeimages/andhipookal.jpg",
    title: "Andhi Pookal Student Festivities",
    subtitle: "A dynamic campus fostering extracurricular brilliance and teamwork",
    category: "Student Community"
  }
];

export const COLLEGE_TIMING = {
  aided: "9:45 AM - 3:15 PM",
  sf: "8:45 AM - 2:15 PM",
  workingDays: "Monday to Saturday (6-Day Order Cycle)"
};

export const THIRUKKURAL_TODAY = {
  kuralNo: 301,
  tamil: "செல்லா விடத்துச் சினந்தீது அல்லவிடத்தும் இல்லவதனின் தீய பிற.",
  transliteration: "Chellaa vidaththuch chinandheedhu allavidaththum illavathanin theeya pira.",
  explanation: "It is ill to be angry towards the powerless; and towards the powerful there is nothing more ruinous than yielding to anger."
};

export const TODAY_DAY_ORDER = {
  dayOrder: "Day Order 6",
  session: "Odd Semester 2026-27",
  status: "Academic Classes In Progress"
};

export const LEADERSHIP = {
  principal: {
    name: "Dr. A. Xavier",
    qualification: "M.Sc., M.Phil., B.Ed., Ph.D.",
    designation: "Principal",
    image: "/images/principal_dr_xavier.jpg",
    message: "For more than 135 years, The Madura College has stood as a sanctuary of knowledge in Madurai. Combining traditional moral virtues with 21st-century academic and scientific rigor, we empower students from every socio-economic stratum to achieve global success while serving humanity with integrity."
  },
  boardMembers: [
    { name: "Sri. S. Rethinavelu", role: "President", image: "https://www.maduracollege.edu.in/assets/images/management/ob2.jpeg" },
    { name: "Sri. N. Jegatheesan", role: "Vice President", image: "https://www.maduracollege.edu.in/assets/images/management/d3.jpeg" },
    { name: "Sri. S. Natanagopal", role: "Secretary", image: "https://www.maduracollege.edu.in/assets/images/management/ob2.jpeg" },
    { name: "Sri. M. Anand", role: "Treasurer", image: "https://www.maduracollege.edu.in/assets/images/management/anand-treasurer21.jpeg" },
    { name: "Sri. H. Lakshmi Shankar", role: "Board Member", image: "https://www.maduracollege.edu.in/assets/images/management/H-LAKSHMI-SHANKAR.jpeg" },
    { name: "Sri. R. Ramachandran", role: "Board Member", image: "https://www.maduracollege.edu.in/assets/images/management/ram.jpeg" },
    { name: "Sri. B. Srinivasan", role: "Board Member", image: "https://www.maduracollege.edu.in/assets/images/management/Srinivasan.jpeg" },
    { name: "Sri. K. Ramesh", role: "Board Member", image: "https://www.maduracollege.edu.in/assets/images/management/ramesh.jpeg" },
    { name: "Sri. K. V. S. Valliappan", role: "Board Member", image: "https://www.maduracollege.edu.in/assets/images/management/KV-S-Valliyapan.jpeg" },
    { name: "Sri. S. Suryanarayanan", role: "Board Member", image: "https://www.maduracollege.edu.in/assets/images/management/surya-narayanan.jpeg" },
    { name: "Sri. V. Balasubramanian", role: "Board Member", image: "https://www.maduracollege.edu.in/assets/images/management/bala.jpeg" },
    { name: "Sri. B. Janardhanan", role: "Board Member", image: "https://www.maduracollege.edu.in/assets/images/management/janardhan.jpeg" },
    { name: "Sri. S. K. Shankar", role: "Board Member", image: "https://www.maduracollege.edu.in/assets/images/management/shankar.jpeg" },
    { name: "Sri. P. R. S. Raman", role: "Board Member", image: "https://www.maduracollege.edu.in/assets/images/management/raman.jpeg" }
  ]
};

export const INFRASTRUCTURE_PHOTOS = [
  {
    title: "DST-FIST Advanced Research Lab",
    image: "/images/infra/science_lab.jpg",
    desc: "Advanced nanotechnology and instrumentation suites equipped with UV-Vis spectrophotometers, thin-film sprayers, cleanroom analytics, and precision research rigs."
  },
  {
    title: "AI, Robotics & Computing Lab",
    image: "/images/infra/computer_lab.jpg",
    desc: "State-of-the-art computer science facility with dual-monitor workstations, high-performance server clusters, neural network simulation tools, and robotics workbench."
  },
  {
    title: "Heritage Academic Blocks & Quad",
    image: "/images/infra/heritage_block.jpg",
    desc: "Majestic colonial stone and red-brick architecture estd. 1889, manicured central quadrangle, and serene academic avenues facing the Tiruparankundram hills."
  },
  {
    title: "Interactive Smart Classrooms",
    image: "/images/infra/smart_classroom.jpg",
    desc: "Stepped lecture theatres equipped with ultra-wide 4K interactive digital smartboards, dual projection, acoustic wood paneling, and lecture recording systems."
  },
  {
    title: "Dr. A.P.J. Abdul Kalam Auditorium",
    image: "/images/infra/auditorium.jpg",
    desc: "Acoustically engineered 1,200-seat multi-tier venue with plush velvet seating, stage spotlight rigs, and conferencing systems for international symposiums."
  },
  {
    title: "Dr. S. Radhakrishnan Digital Library",
    image: "/images/infra/library.jpg",
    desc: "Double-height central library housing over 1,00,000 volumes, INFLIBNET N-LIST digital gateway, research cubicles, and illuminated silent study galleries."
  }
];

export const INSTITUTIONAL_PILLARS = [
  { name: "Gender Equity", icon: "https://www.maduracollege.edu.in/images/gender-equity.png", desc: "Sensitization programs, women empowerment cell and safe academic climate." },
  { name: "Green Initiatives", icon: "https://www.maduracollege.edu.in/images/green-int.png", desc: "5-acre botanical garden, rooftop solar power and rainwater harvesting." },
  { name: "Goals & Objectives", icon: "https://www.maduracollege.edu.in/images/goal.png", desc: "Holistic student development guided by our 135+ year moral charter." },
  { name: "Centre of Excellence", icon: "https://www.maduracollege.edu.in/images/coe.png", desc: "Multidisciplinary DST-FIST scientific research and publication output." },
  { name: "Student Mentoring", icon: "https://www.maduracollege.edu.in/images/mentor.png", desc: "Tutor-ward guidance system monitoring academic and personal growth." },
  { name: "Parent Teacher Assoc.", icon: "https://www.maduracollege.edu.in/images/pta.png", desc: "Active collaborative bridge between parents, faculty and administration." },
  { name: "Downloads Corner", icon: "https://www.maduracollege.edu.in/images/home-down.png", desc: "Access official application forms, academic syllabi and circulars." },
  { name: "Standard Procedures (SOP)", icon: "https://www.maduracollege.edu.in/images/sop.png", desc: "Transparent institutional guidelines, quality protocols and audit compliance." },
  { name: "Student Helpdesk", icon: "https://www.maduracollege.edu.in/images/helpdesk.png", desc: "Dedicated student service support for examinations, scholarships and certificates." }
];

export const REAL_GALLERY = [
  { title: "National Academic Symposium", image: "https://www.maduracollege.edu.in/images/IMG_1867.JPG", cat: "Academics" },
  { title: "Student Convocation Ceremony", image: "https://www.maduracollege.edu.in/images/IMG_1980.JPG", cat: "Convocations" },
  { title: "Campus Conference & Workshops", image: "https://www.maduracollege.edu.in/images/IMG_2382.JPG", cat: "Research" },
  { title: "Pulari Cultural Stage Extravaganza", image: "https://www.maduracollege.edu.in/images/IMG_5646.JPG", cat: "Culture" },
  { title: "NCC Cadets Parade & Sports", image: "https://www.maduracollege.edu.in/images/IMG_5762.JPG", cat: "Sports" },
  { title: "Inter-Collegiate Literary Competitions", image: "https://www.maduracollege.edu.in/images/IMG_5821.JPG", cat: "Youth" },
  { title: "Graduation Honor Roll", image: "https://www.maduracollege.edu.in/images/IMG_6394.JPG", cat: "Graduation" }
];

export const RECRUITER_LOGOS = [
  "https://www.maduracollege.edu.in/new-recruit/scroll-2.jpg",
  "https://www.maduracollege.edu.in/new-recruit/scroll-3.jpg",
  "https://www.maduracollege.edu.in/new-recruit/scroll-4.jpg",
  "https://www.maduracollege.edu.in/new-recruit/scroll-5.jpg",
  "https://www.maduracollege.edu.in/new-recruit/scroll-6.jpg",
  "https://www.maduracollege.edu.in/new-recruit/scroll-7.jpg",
  "https://www.maduracollege.edu.in/new-recruit/scroll-8.jpg",
  "https://www.maduracollege.edu.in/new-recruit/scroll-9.jpg",
  "https://www.maduracollege.edu.in/new-recruit/scroll-10.jpg"
];

export const RECRUITERS = [
  { name: "TVS Motor Company", sector: "Automotive & Engineering", tier: "Core Recruiter", tag: "TVS", color: "from-blue-900 to-red-600", badgeBg: "bg-red-50 text-red-700 border-red-200" },
  { name: "Tata Consultancy Services", sector: "IT Services & Consulting", tier: "Day 1 Tier", tag: "TCS", color: "from-blue-700 to-indigo-800", badgeBg: "bg-blue-50 text-blue-700 border-blue-200" },
  { name: "Cognizant Technology", sector: "Digital Systems & Cloud", tier: "Day 1 Tier", tag: "CTS", color: "from-teal-600 to-blue-700", badgeBg: "bg-teal-50 text-teal-700 border-teal-200" },
  { name: "Wipro Technologies", sector: "Enterprise Cloud & AI", tier: "Day 1 Tier", tag: "WIPRO", color: "from-emerald-600 to-teal-700", badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { name: "Infosys Limited", sector: "Digital Enterprise Suite", tier: "Day 1 Tier", tag: "INFOSYS", color: "from-indigo-600 to-blue-800", badgeBg: "bg-indigo-50 text-indigo-700 border-indigo-200" },
  { name: "Axis Bank", sector: "Banking & Financial Services", tier: "BFSI Premier", tag: "AXIS", color: "from-rose-700 to-pink-800", badgeBg: "bg-rose-50 text-rose-700 border-rose-200" },
  { name: "HDFC Bank", sector: "Commercial & Retail Banking", tier: "BFSI Premier", tag: "HDFC", color: "from-blue-800 to-red-700", badgeBg: "bg-sky-50 text-navy border-sky-300" },
  { name: "ICICI Prudential", sector: "Wealth & Life Insurance", tier: "BFSI Partner", tag: "ICICI", color: "from-amber-600 to-orange-700", badgeBg: "bg-amber-50 text-amber-800 border-amber-200" },
  { name: "Muthoot Finance", sector: "Financial Operations", tier: "BFSI Partner", tag: "MUTHOOT", color: "from-red-600 to-rose-700", badgeBg: "bg-red-50 text-red-700 border-red-200" },
  { name: "Vee Technologies", sector: "Healthcare & Analytics", tier: "Corporate Tier", tag: "VEE TECH", color: "from-cyan-600 to-blue-700", badgeBg: "bg-cyan-50 text-cyan-800 border-cyan-200" },
  { name: "Sutherland Global", sector: "Process & Data Systems", tier: "Corporate Tier", tag: "SUTHERLAND", color: "from-sky-700 to-navy", badgeBg: "bg-blue-50 text-navy border-blue-200" },
  { name: "Focus Edumatics", sector: "EdTech & Learning Tech", tier: "EdTech Tier", tag: "FOCUS", color: "from-violet-600 to-purple-800", badgeBg: "bg-violet-50 text-violet-700 border-violet-200" },
  { name: "Zoho Corporation", sector: "Product SaaS & Cloud", tier: "Product Tier", tag: "ZOHO", color: "from-red-500 via-amber-500 to-emerald-500", badgeBg: "bg-amber-50 text-amber-700 border-amber-300" },
  { name: "L&T Technology Services", sector: "Engineering & R&D", tier: "Core Partner", tag: "L&T", color: "from-slate-700 to-navy", badgeBg: "bg-slate-100 text-slate-800 border-slate-300" }
];

export const PROSPECTUS_LINKS = {
  ug: "https://www.maduracollege.edu.in/bpuplds/PROSPECTUS-UG.pdf",
  pg: "https://www.maduracollege.edu.in/bpuplds/PROSPECTUS-PG.pdf"
};

export const MILESTONES: Milestone[] = [
  {
    year: "1856",
    title: "Genesis as Zilla School",
    description: "Founded in the wake of the historic Wood's Dispatch, seeding modern collegiate education in Madurai.",
    significance: "Laying the foundations of higher learning in Southern Tamil Nadu.",
    category: "origin"
  },
  {
    year: "1889",
    title: "Formal College Status",
    description: "Affiliated to the University of Madras as a Second Grade College, formally establishing The Madura College collegiate department.",
    significance: "Formal inception of collegiate education.",
    category: "origin"
  },
  {
    year: "1905",
    title: "Incorporation of The Madura College Board",
    description: "Eminent philanthropists and citizens of Madurai registered The Madura College Board under the Indian Companies Act.",
    significance: "Democratic and community-driven guardianship.",
    category: "origin"
  },
  {
    year: "1925",
    title: "Relocation to 130-Acre Vidya Nagar Campus",
    description: "Moved to the expansive campus facing Tiruparankundram hills, constructing the iconic heritage stone quadrangle buildings.",
    significance: "Permanent green academic sanctuary.",
    category: "infrastructure"
  },
  {
    year: "1945",
    title: "Madura College Alumni Association (Reg. 2/1945)",
    description: "Old Boys' Association registered under Societies Registration Act 1860, pioneering institutional alumni philanthropy.",
    significance: "Lifelong alumni camaraderie and student support.",
    category: "academic"
  },
  {
    year: "1978",
    title: "UGC Autonomous Status Conferred",
    description: "Conferred autonomous status by the UGC and Tamil Nadu Government as one of the pioneer autonomous institutions.",
    significance: "Academic autonomy for curriculum and examination innovation.",
    category: "autonomy"
  },
  {
    year: "1989",
    title: "Centenary Celebrations",
    description: "Completed 100 years of glorious service to education with national and international felicitation.",
    significance: "Centennial milestone.",
    category: "academic"
  },
  {
    year: "2000s",
    title: "DST-FIST Level-1 Research Grants",
    description: "Awarded central research infrastructure funding by the Department of Science and Technology, Govt. of India.",
    significance: "Establishment of 9 recognized Ph.D. research centers.",
    category: "research"
  },
  {
    year: "2024-2026",
    title: "NAAC 4th Cycle 'A' Grade & Digital Campus",
    description: "Re-accredited (4th Cycle) with 'A' Grade by NAAC; deployment of next-generation smart labs and institutional portals.",
    significance: "135+ years of eminence marching into tomorrow.",
    category: "academic"
  }
];

export const DEPARTMENTS: Department[] = [
  {
    id: "physics",
    name: "Department of Physics",
    code: "PHY",
    established: 1928,
    stream: "Sciences",
    headOfDepartment: "Dr. S. Sivaramakrishnan",
    programmesOffered: ["B.Sc. Physics", "M.Sc. Physics", "Ph.D. Physics"],
    facultyCount: 16,
    researchFocus: "Nanomaterials, Thin Films, Crystal Growth, Optoelectronics, Solar Energy",
    labFacilities: ["DST-FIST Research Lab", "Thin Film Deposition Lab", "X-Ray Diffraction Facility", "Optics Lab"],
    description: "One of the oldest and most prestigious physics departments in South India with recognized research center status."
  },
  {
    id: "chemistry",
    name: "Department of Chemistry",
    code: "CHE",
    established: 1935,
    stream: "Sciences",
    headOfDepartment: "Dr. R. Ramachandran",
    programmesOffered: ["B.Sc. Chemistry", "M.Sc. Chemistry", "Ph.D. Chemistry"],
    facultyCount: 15,
    researchFocus: "Synthetic Organic Chemistry, Green Catalysis, Coordination Polymers, Electrochemistry",
    labFacilities: ["Instrumentation Research Lab", "FT-IR & UV-Vis Spectrophotometry", "Polymer Synthesis Lab"],
    description: "Renowned for research in green catalysis and coordination complexes with central funding."
  },
  {
    id: "mathematics",
    name: "Department of Mathematics",
    code: "MAT",
    established: 1920,
    stream: "Sciences",
    headOfDepartment: "Dr. K. Muthuvel",
    programmesOffered: ["B.Sc. Mathematics", "M.Sc. Mathematics", "Ph.D. Mathematics"],
    facultyCount: 14,
    researchFocus: "Graph Theory, Topology, Fuzzy Algebraic Systems, Differential Equations",
    labFacilities: ["Mathematical Computing Lab", "MATLAB & Mathematica Workstations"],
    description: "Centenary department cultivating analytical rigor, theoretical mathematics, and applied computing."
  },
  {
    id: "computer-science",
    name: "Department of Computer Science & IT",
    code: "CSC",
    established: 1988,
    stream: "Sciences",
    headOfDepartment: "Dr. M. Premkumar",
    programmesOffered: ["B.Sc. Computer Science", "B.Sc. Information Technology", "B.Sc. Data Science", "M.Sc. Computer Science"],
    facultyCount: 18,
    researchFocus: "Artificial Intelligence, Deep Learning, Cloud Computing, Cyber Security, IoT",
    labFacilities: ["AI & Cloud Computing Lab", "Advanced Programming Lab", "IoT Prototyping Centre"],
    description: "Equipped with state-of-the-art gigabit networked laboratories and specialized industry incubation cells."
  },
  {
    id: "botany",
    name: "Department of Botany",
    code: "BOT",
    established: 1952,
    stream: "Sciences",
    headOfDepartment: "Dr. S. Karuppusamy",
    programmesOffered: ["B.Sc. Botany", "M.Sc. Botany", "Ph.D. Botany"],
    facultyCount: 12,
    researchFocus: "Angiosperm Taxonomy, Medicinal Plants, Ethnobotany, Plant Tissue Culture",
    labFacilities: ["Recognized Herbarium", "Tissue Culture Facility", "Botanical Garden (5 Acres)", "Phytochemistry Lab"],
    description: "Houses an acclaimed herbarium repository and a lush five-acre botanical garden with endangered flora."
  },
  {
    id: "zoology",
    name: "Department of Zoology",
    code: "ZOO",
    established: 1956,
    stream: "Sciences",
    headOfDepartment: "Dr. P. Sundararaj",
    programmesOffered: ["B.Sc. Zoology", "M.Sc. Zoology", "Ph.D. Zoology"],
    facultyCount: 11,
    researchFocus: "Aquaculture, Entomology, Environmental Toxicology, Molecular Biology",
    labFacilities: ["Aquaculture Research Ponds", "Entomology Lab", "Electrophoresis & PCR Suite"],
    description: "Pioneering regional aquatic ecology, vector biology, and molecular environmental monitoring."
  },
  {
    id: "commerce",
    name: "Department of Commerce",
    code: "COM",
    established: 1948,
    stream: "Commerce",
    headOfDepartment: "Dr. G. Sivagnanam",
    programmesOffered: ["B.Com", "B.Com (Computer Applications)", "B.Com (Professional Accounting)", "M.Com", "Ph.D. Commerce"],
    facultyCount: 22,
    researchFocus: "Financial Markets, Banking Innovations, Microfinance, Direct & Indirect Taxation, ESG Finance",
    labFacilities: ["Commerce Computer Lab", "Tally ERP & FinTech Suite", "Virtual Trading Sandbox"],
    description: "The premier commerce department in the Madurai region, producing hundreds of Chartered Accountants."
  },
  {
    id: "economics",
    name: "Department of Economics",
    code: "ECO",
    established: 1930,
    stream: "Arts & Humanities",
    headOfDepartment: "Dr. K. Senthil Kumar",
    programmesOffered: ["B.A. Economics", "M.A. Economics", "Ph.D. Economics"],
    facultyCount: 10,
    researchFocus: "Development Economics, Agricultural Economics, Fiscal Federalism, Rural Poverty Alleviation",
    labFacilities: ["Econometric Modeling Lab", "SPSS & Stata Data Suite"],
    description: "Historically celebrated for shaping economic policy thinkers and civil service aspirants of Tamil Nadu."
  },
  {
    id: "tamil",
    name: "Department of Tamil",
    code: "TAM",
    established: 1889,
    stream: "Languages",
    headOfDepartment: "Dr. V. Perumal",
    programmesOffered: ["B.A. Tamil", "M.A. Tamil", "Ph.D. Tamil"],
    facultyCount: 12,
    researchFocus: "Sangam Literature, Epigraphy, Folkloristics, Modern Tamil Literary Criticism",
    labFacilities: ["Palm-leaf Manuscript Archive", "Tamil Computing & Lexicography Cell"],
    description: "Guardian of the rich Pandian heritage, preserving ancient Tamil epigraphy and classical Sangam poetry."
  },
  {
    id: "english",
    name: "Department of English",
    code: "ENG",
    established: 1889,
    stream: "Languages",
    headOfDepartment: "Dr. R. Subramanian",
    programmesOffered: ["B.A. English Literature", "M.A. English Literature", "Ph.D. English"],
    facultyCount: 15,
    researchFocus: "Postcolonial Studies, Translation Studies, Indian Writing in English, Digital Humanities",
    labFacilities: ["Digital English Language Lab (DELL)", "Audio-Visual Phonetics Studio"],
    description: "Fostering literary aesthetics, communicative excellence, and critical cultural theory since 1889."
  },
  {
    id: "biotechnology",
    name: "Department of Biotechnology & Microbiology",
    code: "BIO",
    established: 2003,
    stream: "Sciences",
    headOfDepartment: "Dr. K. Ananthi",
    programmesOffered: ["B.Sc. Biotechnology", "B.Sc. Microbiology", "M.Sc. Microbiology"],
    facultyCount: 10,
    researchFocus: "Industrial Enzymes, Microbial Fermentation, Probiotics, Nanobiotechnology",
    labFacilities: ["Fermentation Unit", "Laminar Flow Sterile Suites", "Microbial Culture Collection"],
    description: "Modern interdisciplinary center driving translational research in microbiology and bio-processing."
  },
  {
    id: "statistics",
    name: "Department of Statistics",
    code: "STA",
    established: 1982,
    stream: "Sciences",
    headOfDepartment: "Dr. T. Pandian",
    programmesOffered: ["B.Sc. Statistics", "M.Sc. Statistics"],
    facultyCount: 8,
    researchFocus: "Statistical Inference, Reliability Theory, Biostatistics, Predictive Analytics",
    labFacilities: ["R & Python Statistical Lab"],
    description: "Providing mathematical modelling and probabilistic analytics for science, government, and industry."
  }
];

export const PROGRAMMES: Programme[] = [
  {
    id: "ug-bsc-phy",
    code: "UG-PHY-01",
    name: "B.Sc. Physics",
    level: "UG",
    stream: "Aided",
    duration: "3 Years (6 Semesters)",
    department: "Department of Physics",
    eligibility: "Higher Secondary (10+2) with Physics, Chemistry and Mathematics",
    seats: 48,
    description: "Comprehensive foundational study of Classical Mechanics, Quantum Physics, Electrodynamics, Solid State Physics, and Computational Optics.",
    highlights: ["Hands-on DST-FIST lab training", "Internship with National Research Labs", "Electronics & Instrumentation workshops"],
    image: "/images/programmes/physics.jpg"
  },
  {
    id: "ug-bsc-che",
    code: "UG-CHE-01",
    name: "B.Sc. Chemistry",
    level: "UG",
    stream: "Aided",
    duration: "3 Years (6 Semesters)",
    department: "Department of Chemistry",
    eligibility: "Higher Secondary (10+2) with Chemistry and Mathematics/Biology",
    seats: 48,
    description: "Rigorous program encompassing Organic, Inorganic, Physical, and Analytical chemistry with laboratory emphasis.",
    highlights: ["Spectroscopic instrumentation analysis", "Industrial visits to chemical plants", "Green chemistry modules"],
    image: "/images/programmes/chemistry.jpg"
  },
  {
    id: "ug-bsc-mat",
    code: "UG-MAT-01",
    name: "B.Sc. Mathematics",
    level: "UG",
    stream: "Aided",
    duration: "3 Years (6 Semesters)",
    department: "Department of Mathematics",
    eligibility: "Higher Secondary (10+2) with Mathematics as a core subject",
    seats: 60,
    description: "Deep immersion in Abstract Algebra, Real Analysis, Complex Variables, Vector Calculus, and Numerical Methods.",
    highlights: ["Computer programming with Python/MATLAB", "Actuarial science foundation", "National Olympiad mentoring"],
    image: "/images/programmes/mathematics.jpg"
  },
  {
    id: "ug-bsc-cs",
    code: "UG-CSC-01",
    name: "B.Sc. Computer Science",
    level: "UG",
    stream: "Self-Finance",
    duration: "3 Years (6 Semesters)",
    department: "Department of Computer Science & IT",
    eligibility: "Higher Secondary (10+2) with Mathematics/Computer Science",
    seats: 60,
    description: "State-of-the-art curriculum covering Data Structures, Web Development, Object-Oriented Software, AI, and Cloud.",
    highlights: ["Full-stack web and mobile development", "Hackathon sprint modules", "TCS/Cognizant placement alignment"],
    image: "/images/programmes/computer_science.jpg"
  },
  {
    id: "ug-bcom-gen",
    code: "UG-COM-01",
    name: "B.Com (General)",
    level: "UG",
    stream: "Aided",
    duration: "3 Years (6 Semesters)",
    department: "Department of Commerce",
    eligibility: "Higher Secondary (10+2) with Commerce/Accountancy",
    seats: 75,
    description: "In-depth education in Financial Accounting, Corporate Law, Auditing, Direct Tax, Banking, and Business Management.",
    highlights: ["CA/CMA integrated coaching assistance", "Tally & GST certification", "Bank internship internships"],
    image: "/images/programmes/commerce.jpg"
  },
  {
    id: "ug-bcom-ca",
    code: "UG-COM-02",
    name: "B.Com (Computer Applications)",
    level: "UG",
    stream: "Self-Finance",
    duration: "3 Years (6 Semesters)",
    department: "Department of Commerce",
    eligibility: "Higher Secondary (10+2) with Commerce & Accountancy/Computer Science",
    seats: 60,
    description: "Synergistic blend of commercial corporate accounting with modern database management and e-commerce architectures.",
    highlights: ["E-Commerce & FinTech development", "Data analytics for finance", "Corporate internships"],
    image: "/images/programmes/commerce.jpg"
  },
  {
    id: "ug-ba-eng",
    code: "UG-ENG-01",
    name: "B.A. English Literature",
    level: "UG",
    stream: "Aided",
    duration: "3 Years (6 Semesters)",
    department: "Department of English",
    eligibility: "Higher Secondary (10+2) with English proficiency",
    seats: 60,
    description: "Rich exploration of British, American, Indian Writing in English, Literary Criticism, and Theatre Studies.",
    highlights: ["Phonetics and spoken English lab", "Journalism and content writing skills", "Dramatics and theatre club"],
    image: "/images/programmes/english.jpg"
  },
  {
    id: "ug-ba-eco",
    code: "UG-ECO-01",
    name: "B.A. Economics",
    level: "UG",
    stream: "Aided",
    duration: "3 Years (6 Semesters)",
    department: "Department of Economics",
    eligibility: "Higher Secondary (10+2) with Economics/Mathematics",
    seats: 60,
    description: "Macro and Micro Economics, Indian Economic Policy, Public Finance, Monetary Economics, and Quantitative Techniques.",
    highlights: ["Civil service exam preparation guidance", "Field economic surveys in rural Madurai", "Budget analysis seminars"],
    image: "/images/programmes/economics.jpg"
  },
  {
    id: "pg-msc-phy",
    code: "PG-PHY-01",
    name: "M.Sc. Physics",
    level: "PG",
    stream: "Aided",
    duration: "2 Years (4 Semesters)",
    department: "Department of Physics",
    eligibility: "B.Sc. Physics with Mathematics as allied subject (min 55%)",
    seats: 25,
    description: "Advanced Classical & Quantum Mechanics, Statistical Physics, Nuclear Physics, Laser & Spectroscopy, and Condensed Matter.",
    highlights: ["Full semester research dissertation", "Access to DST-FIST instrumentation", "CSIR-NET coaching"],
    image: "/images/programmes/physics.jpg"
  },
  {
    id: "pg-msc-cs",
    code: "PG-CSC-01",
    name: "M.Sc. Computer Science",
    level: "PG",
    stream: "Self-Finance",
    duration: "2 Years (4 Semesters)",
    department: "Department of Computer Science & IT",
    eligibility: "B.Sc. Computer Science / IT / BCA / B.Sc. Mathematics with CS",
    seats: 30,
    description: "NextGen technologies: Machine Learning, Deep Neural Networks, Big Data Analytics, Distributed Cloud, and Cyber Security.",
    highlights: ["Industry capstone projects", "Cloud certification credits", "Direct corporate placement pipeline"],
    image: "/images/programmes/computer_science.jpg"
  },
  {
    id: "pg-mcom",
    code: "PG-COM-01",
    name: "M.Com",
    level: "PG",
    stream: "Aided",
    duration: "2 Years (4 Semesters)",
    department: "Department of Commerce",
    eligibility: "B.Com / B.Com (CA) / B.B.A. with min 50% aggregate",
    seats: 36,
    description: "Advanced Corporate Financial Management, International Business, Strategic Human Resource, Investment Analysis, and Research Methodology.",
    highlights: ["Research paper publication requirement", "Stock market simulated trading", "UGC-NET preparation"],
    image: "/images/programmes/commerce.jpg"
  },
  {
    id: "phd-physics",
    code: "PHD-PHY-01",
    name: "Ph.D. in Physics",
    level: "Ph.D.",
    stream: "Aided",
    duration: "3 to 5 Years",
    department: "Department of Physics",
    eligibility: "M.Sc. Physics with min 55% + MKU Common Entrance / UGC-CSIR NET / GATE",
    description: "Doctoral research in Nanotechnology, Crystal Engineering, Optoelectronics, and Materials Science.",
    highlights: ["Recognized Guides approved by MKU", "DST-FIST backed labs", "International publication mentoring"],
    image: "/images/programmes/physics.jpg"
  },
  {
    id: "phd-commerce",
    code: "PHD-COM-01",
    name: "Ph.D. in Commerce",
    level: "Ph.D.",
    stream: "Aided",
    duration: "3 to 5 Years",
    department: "Department of Commerce",
    eligibility: "M.Com with min 55% + MKU Common Entrance / UGC-NET JRF",
    description: "Doctoral research in Banking Dynamics, Fintech Innovations, Entrepreneurship, and Financial Inclusivity.",
    highlights: ["Empirical research focus", "Econometric software access", "High citation research publications"],
    image: "/images/programmes/commerce.jpg"
  }
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-01",
    date: "15 Nov 2026",
    title: "Autonomous End-Semester Examinations (Nov/Dec 2026) — Hall Tickets Released",
    category: "Examination",
    isImportant: true,
    badge: "COE Notice",
    summary: "Students can download their November 2026 Autonomous Examination Hall Tickets through the Controller of Examinations portal using their Register Number and Date of Birth."
  },
  {
    id: "ann-02",
    date: "12 Nov 2026",
    title: "Admissions 2026-2027: Online Applications Open for UG & PG Programmes",
    category: "Admission",
    isImportant: true,
    badge: "Admissions Open",
    summary: "Prospective applicants can submit online applications for Aided and Self-Financing degree programmes. Download prospectus and syllabus guidelines."
  },
  {
    id: "ann-03",
    date: "08 Nov 2026",
    title: "DST-FIST Sponsored National Conference on Advanced Functional Nanomaterials",
    category: "Research",
    badge: "Conference",
    summary: "The Department of Physics organizes a two-day national conference featuring plenary lectures by eminent scientists from IISc, IIT Madras, and CECRI."
  },
  {
    id: "ann-04",
    date: "02 Nov 2026",
    title: "TVS Motor Company & TCS Campus Recruitment Drive — Final Year Registration",
    category: "Campus",
    badge: "Placements",
    summary: "The Placement & Training Cell invites eligible final year UG (B.Sc., B.Com, B.A.) and PG students to register for the upcoming combined campus drive."
  },
  {
    id: "ann-05",
    date: "28 Oct 2026",
    title: "Alumni Meet 2026 — Annual General Body & Distinguished Alumnus Felicitation",
    category: "Campus",
    badge: "Alumni",
    summary: "The Madura College Alumni Association cordially invites all alumni across batches to the Annual Gathering at Dr. A.P.J. Abdul Kalam Memorial Auditorium."
  }
];

export const PLACEMENTS: PlacementStatistic[] = [
  { year: "2025-26", offers: 412, topPackage: "₹8.5 LPA", averagePackage: "₹3.8 LPA", participatingCompanies: 45 },
  { year: "2024-25", averagePackage: "₹3.6 LPA", offers: 389, topPackage: "₹7.8 LPA", participatingCompanies: 42 },
  { year: "2023-24", averagePackage: "₹3.4 LPA", offers: 365, topPackage: "₹7.2 LPA", participatingCompanies: 38 },
  { year: "2022-23", averagePackage: "₹3.2 LPA", offers: 340, topPackage: "₹6.5 LPA", participatingCompanies: 35 },
];

export const NOTABLE_ALUMNI = [
  {
    name: "Sri T. S. Rajam (1901–1982)",
    years: "Class of 1920",
    achievement: "Industrialist & TVS Group Leader; Benefactor & Treasurer of MCB; Funded the modern college stadium.",
    domain: "Industry & Philanthropy"
  },
  {
    name: "A. Vaidyanatha Iyer (1890–1955)",
    years: "Intermediate (FA) Alumnus",
    achievement: "Legendary Freedom Fighter, Leader of the Historic Madurai Temple Entry Movement (1939), Social Reformer.",
    domain: "National Freedom Movement"
  },
  {
    name: "Shri Jana Krishnamurthi",
    years: "Class of 1948",
    achievement: "Former Union Minister of Law & Justice, Govt. of India; National President of BJP; Senior Advocate.",
    domain: "Law, Justice & Governance"
  },
  {
    name: "Dr. V. Sudalaimuthu",
    years: "Alumnus (Commerce)",
    achievement: "Former Vice-Chancellor of Alagappa University; Renowned Academician & Educational Administrator.",
    domain: "Higher Education & Academia"
  }
];

export const FAQS = [
  {
    q: "When was The Madura College granted autonomous status?",
    a: "The Madura College was granted Autonomous status by the UGC and Tamil Nadu Government in 1978, making it one of the earliest pioneer autonomous colleges in the state."
  },
  {
    q: "What is the accreditation status with NAAC?",
    a: "The Madura College has been re-accredited (4th Cycle) with an 'A' Grade by the National Assessment and Accreditation Council (NAAC)."
  },
  {
    q: "What are the college working hours?",
    a: "Regular Aided Stream: 9:45 AM to 3:15 PM. Self-Financed (SF) Stream: 8:45 AM to 2:15 PM across a 6-day order cycle."
  },
  {
    q: "How can students check their autonomous examination results?",
    a: "Results are published by the Controller of Examinations (COE) on the official portal. Students enter their Register Number and Date of Birth to view and download their provisional semester mark sheets."
  },
  {
    q: "Does the college offer research programs leading to a Ph.D.?",
    a: "Yes, The Madura College has 9 recognized research centers in Physics, Chemistry, Botany, Zoology, Mathematics, Commerce, Tamil, English, and Economics offering full-time and part-time Ph.D. programs."
  }
];
