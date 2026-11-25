// Official Knowledge Base extracted from The Madura College Student Handbook 2025-26

export interface HandbookTopic {
  id: string;
  category: string;
  keywords: string[];
  title: string;
  summary: string;
  details: string[];
  officialRules?: string[];
  tables?: {
    headers: string[];
    rows: string[][];
  };
  contactOrLocation?: string;
  relatedQuestions: string[];
}

export const COLLEGE_HANDBOOK_INFO = {
  institution: "The Madura College (Autonomous)",
  affiliation: "Affiliated to Madurai Kamaraj University",
  accreditation: "Re-accredited (4th Cycle) with 'A' Grade by NAAC",
  address: "Vidya Nagar, T.P.K. Road, Madurai – 625 011, Tamil Nadu, India",
  phones: "(0452) 2673354 / 9363233228 / 2672049 / 2672050",
  email: "principal@maduracollege.edu.in",
  website: "www.maduracollege.edu.in",
  motto: "Vidya Dharmena Shobathe (Learning Shines with Righteousness)",
  academicYear: "2025-26",
  vision: "To produce disciplined, competent, spiritually, socially committed and morally upright students through quality education and research.",
  mission: "To provide quality education at affordable cost to the needy and underprivileged sections of society through learner-centric teaching, HRD programmes, e-Governance, and participative management.",
  coreValues: [
    "Integrity",
    "Excellence",
    "Assessment and Improvement",
    "Participatory Decision Making",
    "Liberty",
    "Social Responsibility",
    "Student Focus",
    "Transparency"
  ]
};

export const HANDBOOK_TOPICS: HandbookTopic[] = [
  {
    id: "sf_timings",
    category: "Self-Financed (SF) Stream",
    keywords: ["sf time", "sf timing", "sf timings", "self finance time", "self finance timing", "self-finance time", "time for self finance", "time for self-finance", "sf class hours", "self financing timing", "self finance hours", "sf schedule"],
    title: "Self-Financed (SF) Stream Class Timings",
    summary: "The Self-Financed (SF) stream runs on a morning schedule from 08:45 AM to 02:15 PM across the 6-Day Order cycle.",
    details: [
      "Stream Schedule: 08:45 AM – 02:15 PM (Morning Shift)",
      "Daily Routine: 5 one-hour periods with a 20-minute morning interval.",
      "Period 1: 08:45 AM – 09:45 AM",
      "Period 2: 09:45 AM – 10:40 AM",
      "Morning Interval Break: 10:40 AM – 11:00 AM (20 mins)",
      "Period 3: 11:00 AM – 12:00 PM",
      "Period 4: 12:00 PM – 01:05 PM",
      "Period 5: 01:15 PM – 02:15 PM",
      "Comparison: The Regular Aided Stream runs in the day shift from 09:45 AM to 03:15 PM."
    ],
    officialRules: [
      "Students must be inside their classrooms before the 08:45 AM bell. The 75% attendance rule strictly applies to all SF lecture and lab hours."
    ],
    relatedQuestions: [
      "What programmes are offered in Self-Finance (SF)?",
      "What are the Regular Aided stream timings?",
      "What is the minimum attendance required?"
    ]
  },
  {
    id: "self_finance_stream",
    category: "Self-Financed (SF) Stream",
    keywords: ["sf", "self finance", "self-finance", "self financing", "s.f", "sf stream", "self financed", "self supporting", "unaided", "sf courses", "sf programmes", "sf department", "sf admission"],
    title: "Self-Financed (SF) Stream — Overview & Programmes",
    summary: "Established in 1983, the Self-Financed (SF) stream offers career-driven UG & PG degrees with specialized AI, computing, and commercial laboratories.",
    details: [
      "General Timings: 08:45 AM – 02:15 PM (Morning Shift).",
      "UG Programmes: B.Sc. Computer Science (60 seats) and B.Com (Computer Applications) (60 seats).",
      "PG Programmes: M.Sc. Computer Science (30 seats) with advanced machine learning and data science curriculum.",
      "Research & Ph.D.: Full-time and part-time doctoral research in Computer Science and Commerce.",
      "Laboratories & Facilities: Dedicated AI & Robotics Lab, high-speed leased line computer centres, and DST-FIST lab access.",
      "Autonomous CBCS Framework: Outcome-Based Education (OBE) syllabus aligned to top corporate recruiter expectations.",
      "Degrees: All degrees are officially conferred by Madurai Kamaraj University (MKU)."
    ],
    officialRules: [
      "The 75% attendance rule, CIA continuous assessments, and COE autonomous examinations apply uniformly across all Self-Finance courses."
    ],
    relatedQuestions: [
      "What are the Self-Finance class timings?",
      "How do I apply for B.Sc. Computer Science or B.Com CA?",
      "What are the top placement recruiters?"
    ]
  },
  {
    id: "aided_timings",
    category: "Regular (Aided) Stream",
    keywords: ["aided time", "aided timing", "aided timings", "regular time", "aided schedule", "time for aided", "aided class hours", "regular timing"],
    title: "Regular (Aided) Stream Class Timings",
    summary: "The Regular Aided stream operates in the day shift from 09:45 AM to 03:15 PM across the 6-Day Order cycle.",
    details: [
      "Stream Schedule: 09:45 AM – 03:15 PM (Day Shift)",
      "Daily Routine: 5 one-hour periods with a 40-minute lunch break.",
      "Hour I: 09:45 AM – 10:40 AM",
      "Hour II: 10:45 AM – 11:40 AM",
      "Hour III: 11:45 AM – 12:40 PM",
      "Lunch Break: 12:40 PM – 01:20 PM (40 mins)",
      "Hour IV: 01:20 PM – 02:15 PM",
      "Hour V: 02:15 PM – 03:15 PM",
      "Comparison: Self-Financed (SF) morning stream runs from 08:45 AM to 02:15 PM."
    ],
    officialRules: [
      "Late entry after 09:45 AM requires permission from the department HOD or Vice Principal."
    ],
    relatedQuestions: [
      "What are the Self-Financed stream timings?",
      "How is CIA calculated?",
      "What is the minimum attendance required?"
    ]
  },
  {
    id: "college_timings",
    category: "Schedule & Routine",
    keywords: ["time", "timing", "class hours", "schedule", "lunch", "hours", "routine", "period", "bell", "college timings"],
    title: "Class Hours & Daily College Timings (Aided & SF)",
    summary: "The college operates two shifts: Regular Aided (09:45 AM – 03:15 PM) and Self-Financed SF (08:45 AM – 02:15 PM).",
    details: [
      "The college follows the Day-Order system (Day Order I to VI).",
      "SELF-FINANCED (SF) STREAM: 08:45 AM – 02:15 PM (Morning Shift)",
      "• Period 1: 08:45 AM – 09:45 AM",
      "• Period 2: 09:45 AM – 10:40 AM",
      "• Morning Break: 10:40 AM – 11:00 AM",
      "• Period 3: 11:00 AM – 12:00 PM",
      "• Period 4: 12:00 PM – 01:05 PM",
      "• Period 5: 01:15 PM – 02:15 PM",
      "",
      "REGULAR (AIDED) STREAM: 09:45 AM – 03:15 PM (Day Shift)",
      "• Hour I: 09:45 AM – 10:40 AM",
      "• Hour II: 10:45 AM – 11:40 AM",
      "• Hour III: 11:45 AM – 12:40 PM",
      "• Lunch Break: 12:40 PM – 01:20 PM",
      "• Hour IV: 01:20 PM – 02:15 PM",
      "• Hour V: 02:15 PM – 03:15 PM"
    ],
    relatedQuestions: [
      "What are the Self-Finance (SF) specific timings?",
      "What are the attendance rules?",
      "How is CIA calculated?"
    ]
  },
  {
    id: "attendance_regulations",
    category: "Attendance & Leave",
    keywords: ["attendance", "75", "65", "condonation", "shortage", "od", "on duty", "leave", "medical", "absent", "repeat course"],
    title: "Attendance Regulations & Minimum Requirements",
    summary: "A strict minimum of 75% attendance in each course is mandatory to be eligible to sit for the End-Semester Examinations.",
    details: [
      "Attendance is marked every hour by the course teacher.",
      "75% and above: Fully eligible to appear for the End-Semester Examination.",
      "65% to 75% (with OD / medical reasons): Permitted to write examinations only after payment of a Condonation Fine decided by the Attendance Committee.",
      "Below 65% (or below 75% without condonation): STRICTLY NOT PERMITTED to write the Semester Examination. Such students must REPEAT the course after completing the programme duration (3 years for UG, 2 years for PG).",
      "Leave & OD Submission: Any leave (including sick leave and On Other Duty) must be applied in the prescribed format within THREE days of taking leave.",
      "Sick leave must be accompanied by an official Medical Certificate.",
      "OD applications must be accompanied by a copy of the Certificate of Participation."
    ],
    officialRules: [
      "Maximum admissible OD in a semester: Sports Zonal – 10 days; Sports University/State – 16 days; NSS/NCC/Co-curricular – 35 days; Internship/Field Project – Entire duration."
    ],
    relatedQuestions: [
      "How to apply for leave or OD?",
      "How do attendance marks contribute to CIA?",
      "What happens if attendance is below 65%?"
    ]
  },
  {
    id: "cia_internal_assessment",
    category: "Examinations & Grading",
    keywords: ["cia", "internal", "internals", "continuous internal assessment", "tests", "assignment", "seminar", "retest"],
    title: "Continuous Internal Assessment (CIA) - 25 Marks",
    summary: "Every theory course is evaluated out of 100 marks (25 marks CIA + 75 marks End-Semester Exam). The internal mark scored is final and cannot be improved later.",
    details: [
      "Total CIA for Theory Courses = 25 Marks.",
      "Component 1 - Centralized Internal Tests: 10 Marks (Two centralized tests are conducted; the average mark of both tests is awarded).",
      "Component 2 - Assignment: 5 Marks (Timely submission is mandatory).",
      "Component 3 - Attendance: 5 Marks (95-100%: 5 marks; 85-94%: 4 marks; 75-84%: 3 marks; 50-74%: 2 marks).",
      "Component 4 - Seminar / Quiz / Mini-project / Participative Learning: 5 Marks.",
      "Retest Policy: If a student cannot appear for an internal test due to genuine medical/emergency reasons, they can apply for a retest in the prescribed format with documentary proof within the same semester.",
      "THE INTERNAL MARK SCORED BY THE STUDENT FOR ANY COURSE IS FINAL. THERE IS NO SCOPE FOR IMPROVEMENT AFTER THE END OF THE SEMESTER."
    ],
    relatedQuestions: [
      "What is the passing minimum for UG and PG?",
      "How is attendance converted to marks?",
      "How to apply for a retest?"
    ]
  },
  {
    id: "passing_minimum_grading",
    category: "Examinations & Grading",
    keywords: ["passing mark", "pass mark", "passing minimum", "grades", "grade point", "cgpa", "distinction", "classification", "first class"],
    title: "Passing Minimum, Grading System & Classification",
    summary: "Passing minimum for UG Theory is 27/75 in End-Sem and 40/100 Total. For PG Theory, it is 34/75 in End-Sem and 50/100 Total.",
    details: [
      "UNDERGRADUATE (UG) PASSING MINIMUM:",
      "• Theory / Add-on: End-Sem Exam min = 27 marks; Aggregate Total min = 40 marks.",
      "• Practicals: End-Sem Exam min = 18/60 or 27/75; Aggregate Total min = 40 marks.",
      "",
      "POSTGRADUATE (PG) PASSING MINIMUM:",
      "• Theory: End-Sem Exam min = 34 marks; Aggregate Total min = 50 marks.",
      "• Practicals: End-Sem Exam min = 34 marks; Aggregate Total min = 50 marks.",
      "",
      "UG GRADING SCALE (out of 100):",
      "• 95–100: Grade O (Outstanding, Grade Point 10)",
      "• 85–94: Grade D+ (Distinction Plus, GP 9)",
      "• 75–84: Grade D (Distinction, GP 8)",
      "• 65–74: Grade A+ (Very Good, GP 7)",
      "• 55–64: Grade A (Good, GP 6)",
      "• 45–54: Grade B (Average, GP 5)",
      "• 40–44: Grade C (Satisfactory, GP 4)",
      "• Below 40: RA (Re-Appearance)",
      "",
      "FINAL DEGREE CLASSIFICATION:",
      "• 75% to 100% (Passed in 1st attempt): First Class with Distinction",
      "• 60% to 100%: First Class",
      "• 50% to 59%: Second Class",
      "• Below 50%: Third Class"
    ],
    relatedQuestions: [
      "How does revaluation work?",
      "Who can appear for supplementary examinations?",
      "What are the arrear exam rules?"
    ]
  },
  {
    id: "valuation_revaluation_supplementary",
    category: "Examinations & Grading",
    keywords: ["revaluation", "double valuation", "third valuation", "supplementary", "arrears", "evaluation", "scrutiny"],
    title: "Double Valuation, Revaluation & Supplementary Exams",
    summary: "Single valuation for UG; Double valuation for PG. Higher mark awarded in revaluation. Supplementary exams available for final-year students.",
    details: [
      "VALUATION SYSTEM:",
      "• UG Programmes: Single valuation by external examiners.",
      "• PG & M.Phil. Programmes: Double valuation (one internal and one external examiner).",
      "• PG Third Valuation: If the mark variation between two examiners exceeds 15%, the script is automatically sent for a 3rd valuation. The two nearest marks are averaged.",
      "",
      "REVALUATION:",
      "• Students can apply for revaluation online through the Examination Portal after results publication.",
      "• Single external revaluation will be done. The higher of the original and revaluation marks will be awarded.",
      "",
      "SUPPLEMENTARY EXAMINATIONS:",
      "• Eligible candidates: Students with any number of arrears in the FINAL semester, and/or ONLY ONE outstanding arrear in all previous semesters put together.",
      "• Conducted immediately after final semester results declaration so students don't lose a career year."
    ],
    relatedQuestions: [
      "What is the three-year course regulation limit?",
      "What are the penalties for exam malpractice?",
      "How to apply on the examination portal?"
    ]
  },
  {
    id: "malpractice_punishments",
    category: "Discipline & Regulations",
    keywords: ["malpractice", "copying", "cheating", "punishment", "debar", "rustication", "impersonation", "squad", "annexure"],
    title: "Penalties for Examination Malpractice (MKU & College Rules)",
    summary: "Strict disciplinary penalties apply for malpractice under Chapter VII Disciplinary Regulations and MKU guidelines.",
    details: [
      "1. Possession of Incriminating Material: Current examination cancelled. Allowed to continue course and write the next examination.",
      "2. Copying / Exchange of Answer Scripts:",
      "   • Confessed at Centre & Enquiry: Current exam cancelled, debarred from next examination, rusticated for 2 semesters (or 1 academic year).",
      "   • Confessed at one place only: Current exam cancelled, debarred from next 2 examinations, rusticated for 2 semesters (or 1 academic year).",
      "   • No confession at either: Current exam cancelled, debarred from next 3 examinations, rusticated for 2 semesters (or 1 academic year).",
      "   • In case of exchange of answer scripts, all students involved receive the same punishment.",
      "3. Impolite / Disrespectful Behavior to Invigilator or Superintendent: Current exam cancelled, debarred from next 4 examinations, rusticated for 2 semesters (1 year).",
      "4. Inserting Answer Sheets from Outside / Running Away with Answer Script / Destroying Evidence: Current exam cancelled, debarred from next 5 examinations, rusticated for 2 semesters.",
      "5. Impersonation (Taking exam for someone else): Current exam cancelled, debarred from next 5 examinations, rusticated for 4 semesters (2 full academic years). In case of an outside impersonator, handed over to the Police for criminal prosecution."
    ],
    officialRules: [
      "'Current exam cancelled' means all papers (including arrears) written in that semester examination session are cancelled."
    ],
    relatedQuestions: [
      "What is the Code of Conduct on campus?",
      "What is the Anti-Ragging policy?",
      "How is discipline monitored?"
    ]
  },
  {
    id: "cbcs_curriculum_structure",
    category: "Academics & Degrees",
    keywords: ["cbcs", "credits", "part 1", "part 2", "part 3", "part 4", "part 5", "obe", "mooc", "nptel", "swayam", "nme", "sec"],
    title: "Choice Based Credit System (CBCS) & Credit Requirements",
    summary: "Minimum 140/141 credits required for Bachelor's degrees; 90/91 credits for Master's degrees under Outcome-Based Education (OBE).",
    details: [
      "UNDERGRADUATE CBCS 5-PART STRUCTURE:",
      "• Part I: Language – Tamil, Hindi, or Sanskrit (Students not studying Tamil in Part I MUST choose Basic Tamil or Advanced Tamil as NME).",
      "• Part II: English (CLIL / TANSCHE bridge curriculum).",
      "• Part III: Major Core, Allied Disciplines, Project & Internship.",
      "• Part IV: Elective & Statutory Courses:",
      "   - Environmental Studies (UGC/TANSCHE mandated)",
      "   - Gender Studies",
      "   - Universal Human Values & Professional Ethics",
      "   - Skill Enhancement Courses (SEC) for employability",
      "   - Non-Major Electives (NME) from other disciplines or MOOCs",
      "• Part V: Extension & Social Service (Mandatory: NSS, NCC, YRC, or Physical Education).",
      "",
      "EXTRA CREDITS THROUGH MOOCs:",
      "Students can earn extra credits over and above 140/90 by completing courses on SWAYAM, NPTEL (Madura College is an official Local Chapter), and Spoken Tutorial (IIT Bombay)."
    ],
    relatedQuestions: [
      "What are the Part V extension activities?",
      "Are summer internships mandatory?",
      "How do I choose NME courses?"
    ]
  },
  {
    id: "library_harvey",
    category: "Campus Facilities",
    keywords: ["library", "harvey", "books", "timing", "n-list", "inflibnet", "autolib", "fine", "reading room", "e-books"],
    title: "Harvey Library & Digital Learning Resources",
    summary: "Established in 1949 with a donation from Madura Mills, fully automated with AutoLib LMS and INFLIBNET N-LIST.",
    details: [
      "Timings: 09:30 AM to 05:30 PM on all working days.",
      "Automation: AutoLib Library Management System with digital barcode borrowing.",
      "Lending & ID: Identity card must be presented for borrowing/returning books.",
      "Overdue Fine: Re. 1/- per day per book after the due date.",
      "Damaged / Lost Books: Must be replaced by the student or the replacement cost will be recovered.",
      "INFLIBNET N-LIST Member: Access to over 6,000+ peer-reviewed e-journals and 31,35,000+ e-books for students, researchers, and faculty.",
      "Digital Reference Section: Offers audio talking books, video lectures, e-Books, and internet browsing stations.",
      "Department Libraries: In addition to Harvey Central Library, each academic department maintains its own specialized library."
    ],
    contactOrLocation: "Harvey Library Building, Central Campus (Librarian: Dr. C. Hema)",
    relatedQuestions: [
      "What are the college timings?",
      "Where is the digital reference section?",
      "How do I access N-LIST?"
    ]
  },
  {
    id: "fees_payments_regulations",
    category: "Fees & Finance",
    keywords: ["fee", "fees", "tuition", "payment", "due date", "defaulters", "roll removal", "science fee", "caution deposit"],
    title: "College Fees, Payment Deadlines & Roll Removal",
    summary: "Fees are collected strictly in online mode. Failure to pay within due dates results in roll removal.",
    details: [
      "Online Payment Only: College fees and examination fees must be paid through the official Students' Portal / Examination Portal.",
      "Aided Stream UG Tuition Fee: Exempted by Govt. of Tamil Nadu for regular undergraduate aided streams; only nominal Science/Caution/Special fees apply.",
      "PG Tuition Fee: Rs. 750/- per year (Rs. 375/- per semester for M.Sc. / M.Com. / M.A.).",
      "Special Fees Breakdown: Games & Sports (Rs. 205), Library (Rs. 30), Stationery & Tests (Rs. 25), Handbook (Rs. 10), Magazine (Rs. 12), Medical (Rs. 25), Convocation (Rs. 25), NSS (Rs. 10), Entrance & Recognition (Rs. 600).",
      "CRITICAL RULE ON DEFAULTERS: Students who do not pay the college fee before the prescribed last date with fine are liable to have their names REMOVED from the rolls.",
      "Fee refund is processed strictly as per UGC and State Government norms."
    ],
    relatedQuestions: [
      "What is the date for payment without fine?",
      "How do I pay exam fees online?",
      "What happens if my name is removed from the rolls?"
    ]
  },
  {
    id: "part_v_extension",
    category: "Student Activities",
    keywords: ["ncc", "nss", "yrc", "youth red cross", "sports", "physical education", "part 5", "part v"],
    title: "Part V: Extension Activities (NCC, NSS, YRC, Physical Education)",
    summary: "Mandatory for all undergraduate students to register and actively participate in one of the Part-V schemes.",
    details: [
      "1. National Cadet Corps (NCC): Youth development movement under NCC Act XXXI of 1948. Focuses on leadership, adventure training, national integration, and discipline. Officer: Dr. S. V. Karthikeyan (Chemistry).",
      "2. National Service Scheme (NSS): 4 active units for hands-on community service, village adoption, literacy drives, and blood donation camps. Programme Officers: Dr. M. Rabert (Boys Unit 12), Dr. A. Karuppusamy (Boys Unit 11), Dr. M. Hazmath Farzana (Girls Unit 10), Dr. M. Bhavithra (Girls Unit 217).",
      "3. Youth Red Cross (YRC): Established in 2017 with 2 units (100 students: 50 boys, 50 girls). Focuses on protection of health and life, community service to the suffering, and blood donation. Co-ordinators: Dr. S. Selvakumar and Dr. S. Krithika (Commerce).",
      "4. Physical Education & Sports: Extensive sports fields, basketball and tennis courts, modern gym, and track. Director: Dr. K. Kathirvelpandian."
    ],
    relatedQuestions: [
      "What is the maximum OD permitted for NCC/NSS?",
      "How many credits does Part V carry?",
      "Who are the NSS programme officers?"
    ]
  },
  {
    id: "student_support_mentoring",
    category: "Student Support & Welfare",
    keywords: ["mentor", "mentor system", "ratio", "grievance", "counselling", "student council", "study circle"],
    title: "Mentor System (1:20 Ratio) & Student Support Services",
    summary: "Every student is assigned a personal faculty mentor in a 1:20 ratio as their primary guide and counsellor.",
    details: [
      "Mentor-Mentee System: 1 faculty mentor is assigned for every 20 students. The mentor serves as a personal guide, counsellor, and administrative link for all academic, personal, and career queries.",
      "Students' Grievance Redressal Cell: Headed by Principal and Dean of Academics for transparent handling of academic and campus concerns.",
      "Students' Counselling Cell: Co-ordinated by Dr. C. Hema, Dr. C. Thangapandi, Dr. P. Kannan, and Dr. K. Kathirvelpandian to provide confidential psychological and emotional counselling.",
      "Study Circles: Peer-learning study groups registered with the NAAC office for competitive exams like UPSC, CAT, JAM, CSIR-NET, TNPSC, and SET.",
      "Students' Council: Democratically elected student body representing all classes; organizes assemblies, newsletters, magazines, and communicates student suggestions as part of participative management."
    ],
    relatedQuestions: [
      "Who is the Presiding Officer for Internal Complaints Committee?",
      "What is the Anti-Ragging contact?",
      "How do study circles work?"
    ]
  },
  {
    id: "discipline_zero_tolerance",
    category: "Discipline & Regulations",
    keywords: ["anti ragging", "ragging", "sexual harassment", "icc", "drugs", "dress code", "id card", "rules"],
    title: "Campus Code of Conduct, Zero-Tolerance & Safety Cells",
    summary: "Mandatory ID cards, modest formal dress, zero tolerance against ragging, drugs, and sexual harassment.",
    details: [
      "1. Identity Cards: Must be visibly worn at all times inside the campus.",
      "2. Dress Code: Simple, modest formal attire. Costly jewelry or valuable items should not be brought.",
      "3. Mobile Phone & Laptop Usage: Strictly for constructive academic learning only.",
      "4. Zero Tolerance on Ragging: Ragging in any form is a severe criminal offence. Anti-Ragging Cell (Convenor: Dr. P.S. Hari Krishnan) and Anti-Ragging Squad patrol campus regularly.",
      "5. Zero Tolerance on Drugs: Possession, use, or distribution of narcotic substances or alcohol on campus results in IMMEDIATE EXPULSION and criminal police prosecution.",
      "6. Internal Complaints Committee (ICC / Prevention of Sexual Harassment): Presiding Officer: Dr. C. Hema (Librarian); Faculty & Parent representatives ensure safe, dignified learning for all women students and staff.",
      "7. Damage to Campus Property: Public property damage is punishable by fine and disciplinary suspension under Chapter VII Madras Educational Rules."
    ],
    relatedQuestions: [
      "What are the penalties for exam cheating?",
      "Who is on the Anti-Ragging Committee?",
      "What is the ICC committee?"
    ]
  },
  {
    id: "history_and_milestones",
    category: "Institutional Heritage",
    keywords: ["history", "heritage", "1889", "1856", "1978", "established", "zilla school", "robert fischer", "annamalai chettiar", "tvs", "setupathi"],
    title: "135+ Years of History & Epochal Milestones",
    summary: "Tracing roots back to 1856 Zilla School, 1889 establishment, 1937 move to 43-acre campus, and 1978 UGC autonomy.",
    details: [
      "• 1856: Government Zilla School started following Macaulay's Dispatch of 1854.",
      "• 1880: College department added to the Zilla School.",
      "• 1889: Taken over by the Madura Native School Committee and renamed The Madura College Committee (Foundation of The Madura College).",
      "• 1905: Registered under the Indian Companies Act as 'The Madura College Board'.",
      "• 1906: Section for female students opened.",
      "• 1925: Upgraded to First Grade College.",
      "• 1937: Moved to current expansive campus of 43 acres (5 acres bequeathed by Robert S. Fischer; rest donated by Raja Sir Annamalai Chettiar).",
      "• 1941: P.M. Sankara Iyer Hall constructed.",
      "• 1946: Regained First Grade status after community door-to-door fundraising.",
      "• 1947: TVS Hostel constructed with Rs. 1 Lakh donation from M/s T.V. Sundaram Iyengar and Sons Pvt. Ltd.",
      "• 1949: Harvey Library founded with Rs. 1 Lakh contribution from The Madura Mills Co. Ltd.",
      "• 1950: Setupathi Science Block built with support of the Rajasaheb of Ramnad.",
      "• 1978: Autonomous status conferred by the UGC in the very first batch of autonomous colleges in India!",
      "• 1983: Self-Financing stream established.",
      "• 1997: Admitted women students in Undergraduate programmes."
    ],
    relatedQuestions: [
      "What is the meaning of the Coat of Arms?",
      "Who was the first principal?",
      "Who are the key donors of the campus?"
    ]
  },
  {
    id: "coat_of_arms_symbols",
    category: "Institutional Heritage",
    keywords: ["coat of arms", "logo", "motto", "meaning", "lion", "elephant", "lotus", "pranava", "colors"],
    title: "College Coat of Arms & Emblem Symbolism",
    summary: "Motto: 'Vidya Dharmena Shobathe' (Learning Shines with Righteousness).",
    details: [
      "• Lion: Symbolizes courage and power; the divine mount on which Goddess Sakthi rode when she slew Mahishasura, the embodiment of Tamas (darkness/ignorance).",
      "• Elephant Head: Represents Sri Ganesha, the God of Wisdom, intellect, and obstacle-removal.",
      "• Two Lotuses: Red and White lotuses on either side symbolize the ascension of human spirit from the muddy bottom of lower nature to achieve purity (white) and renunciation (red).",
      "• Pranava (Om): The coping stone of the arch of human spiritual and intellectual progress.",
      "• Institutional Colors:",
      "   - White: Purity",
      "   - Blue: Love and devotion",
      "   - Yellow: Sacrifice and service"
    ],
    relatedQuestions: [
      "What is the college prayer?",
      "What is the Tamil Thai Vaazhthu?",
      "What is the vision and mission?"
    ]
  },
  {
    id: "forms_and_applications",
    category: "Student Services & Forms",
    keywords: ["forms", "bonafide", "transfer certificate", "conduct certificate", "bus pass", "retest form", "leave form"],
    title: "Student Request Forms, Certificates & Bus Pass Concession",
    summary: "Forms and procedures for Bonafide, Transfer, Conduct Certificates, Leave applications, and TNSTC bus pass concessions.",
    details: [
      "1. Students' Request Form: Used to apply for Bonafide Certificate, Course Certificate, Transfer Certificate (TC), or Conduct Certificate at the Principal's Office.",
      "2. Leave Application Form: To apply for Personal, Medical, or On Other Duty (OD) leave. Must be signed by Student, Parent, Mentor/HOD, and Principal/Vice Principal within 3 days.",
      "3. TNSTC Bus Pass Concession Form (பேருந்து சலுகைக் கட்டண அனுமதி படிவம்): For submitting to the Branch Manager, Tamil Nadu State Transport Corporation (TNSTC) Madurai Division for free/concession travel passes between home address and college.",
      "4. Retest Application Form: For students absent during centralized CIA tests due to medical grounds; submitted with medical certificate and approved by Mentor, HOD, and Principal."
    ],
    relatedQuestions: [
      "How to access Vidyaan student portal?",
      "How do I apply for retest?",
      "What are the office timings?"
    ]
  },
  {
    id: "calendar_key_dates",
    category: "Schedule & Routine",
    keywords: ["calendar", "dates", "exam date", "reopening", "cia dates", "holidays", "last working day", "odd semester", "even semester"],
    title: "Academic Calendar 2025-26 Key Dates",
    summary: "Complete semester schedule including reopening, internal test dates, practical exams, and semester end dates.",
    details: [
      "ODD SEMESTER 2025:",
      "• June 16, 2025: College reopens for Odd Semester; College fee collection begins.",
      "• June 18, 2025: Student Induction Programme (SIP) for I Year UG inaugurated.",
      "• July 16, 2025: Last date for payment of college fee WITHOUT fine.",
      "• July 24, 2025: Last date for payment of college fee WITH fine.",
      "• July 28, 2025: Roll removal of defaulters who failed to pay fee.",
      "• August 4 – 13, 2025: Centralized CIA – I examinations.",
      "• September 22 – 30, Oct 6, 2025: Centralized CIA – II examinations.",
      "• October 14 – 16, 2025: Retest for eligible students on medical grounds.",
      "• October 17, 2025: Practical examinations commence.",
      "• October 31, 2025: Last working day for Odd Semester (92 working days).",
      "• November 3, 2025: Commencement of Odd Semester Theory Examinations.",
      "",
      "EVEN SEMESTER 2025-26:",
      "• December 1, 2025: College reopens for Even Semester.",
      "• January 21 – 30, 2026: Centralized CIA – I examinations.",
      "• March 16 – 26, 2026: Centralized CIA – II examinations.",
      "• March 30 – April 6, 2026: Retest examinations.",
      "• April 7, 2026: Practical examinations commence.",
      "• April 17, 2026: Last working day for Even Semester (92 working days)."
    ],
    relatedQuestions: [
      "What are the fees payment due dates?",
      "When are Odd Semester exams conducted?",
      "How many working days in a semester?"
    ]
  },
  {
    id: "admissions_process",
    category: "Admissions & Programmes",
    keywords: ["admission", "admissions", "apply", "application", "eligibility", "portal", "prospectus", "cutoff", "seats", "how to apply"],
    title: "Admission Procedures & Eligibility Guidelines",
    summary: "Admissions are conducted transparently via online application for both Aided and Self-Financed (SF) streams strictly as per Tamil Nadu Govt. and MKU norms.",
    details: [
      "Online Application: Candidates can register and apply online through the official admission portal.",
      "Streams: Available for both Aided (Govt. subsidized) and Self-Financed (SF) degree programmes.",
      "UG Eligibility: Higher Secondary Examination (10+2 / HSC) from Tamil Nadu Board or recognized equivalent.",
      "PG Eligibility: Relevant undergraduate degree from a recognized university with required percentage.",
      "Reservation Policy: Follows Tamil Nadu Government reservation rules (OC, BC, BCM, MBC/DNC, SC, SCA, ST).",
      "Special Quotas: Sports persons, Differently-Abled candidates, and Children of Ex-Servicemen quotas as per government norms.",
      "Documents Required: 10th & 12th Marksheets, Transfer Certificate (TC), Community Certificate, Conduct Certificate, Special Category Certificate (if applicable), and Passport size photographs."
    ],
    contactOrLocation: "Admissions Office, Main Administrative Block (admission@maduracollege.edu.in)",
    relatedQuestions: [
      "What are the Self-Finance (SF) programmes?",
      "What is the fee structure?",
      "What are the college timings?"
    ]
  },
  {
    id: "placements_careers",
    category: "Career & Placement",
    keywords: ["placement", "placements", "recruiter", "recruiters", "companies", "jobs", "salary", "tvs", "tcs", "zoho", "infosys", "wipro", "campus interview"],
    title: "Placement Cell & Career Development",
    summary: "Active Training & Placement Cell partnering with leading multinational companies and corporate recruiters for on-campus drives.",
    details: [
      "Top Corporate Recruiters: TVS Group, Tata Consultancy Services (TCS), Cognizant (CTS), Wipro, Infosys, Zoho Corporation, L&T, Axis Bank, HDFC, and Muthoot.",
      "Training Programmes: Soft skills workshops, technical aptitude prep, coding bootcamps, and mock interviews for final and pre-final year students.",
      "Placement Record: Over 450+ students placed annually across IT, banking, manufacturing, and analytics sectors.",
      "Internships: Mandatory summer internships and industry collaborative projects for all UG and PG students."
    ],
    contactOrLocation: "Placement Cell, Dr. A.P.J. Abdul Kalam Block",
    relatedQuestions: [
      "What are the computer science programmes?",
      "Are summer internships mandatory?",
      "What extra credit courses can I take?"
    ]
  },
  {
    id: "campus_hostel_facilities",
    category: "Campus Facilities",
    keywords: ["hostel", "hostels", "accommodation", "room", "mess", "tvs hostel", "stay", "boys hostel", "girls hostel"],
    title: "TVS Hostel & Student Accommodation",
    summary: "Historic TVS Hostel established in 1947 through generous donations from T.V. Sundaram Iyengar and Sons, offering safe, hygienic residential facilities.",
    details: [
      "TVS Hostel History: Founded in 1947 with a ₹1 Lakh donation from M/s T.V. Sundaram Iyengar and Sons Pvt. Ltd.",
      "Facilities: Well-ventilated rooms, hygienic vegetarian and non-vegetarian mess, reading room, Wi-Fi connectivity, and recreation hall.",
      "Security & Discipline: 24/7 CCTV surveillance, resident deputy wardens, and strict anti-ragging measures.",
      "Admission: Separate application must be submitted to the Hostel Warden after securing college admission."
    ],
    contactOrLocation: "TVS Hostel Campus, Near Sports Pavilion",
    relatedQuestions: [
      "What are the college rules?",
      "Where is the Harvey Library located?",
      "What are the sports facilities?"
    ]
  }
];

export const FREQUENT_QUESTIONS = [
  "What is the minimum attendance required?",
  "How is CIA calculated (25 marks breakdown)?",
  "What is the passing minimum for UG & PG?",
  "What are the penalties for exam malpractice?",
  "What are the daily college timings and lunch hours?",
  "How do I apply for a Bonafide or Bus Pass Concession?",
  "Tell me about the 135+ years history of the college",
  "What does the College Coat of Arms symbolize?"
];
