import { HANDBOOK_TOPICS, HandbookTopic } from '../data/handbookData';
import {
  COLLEGE_INFO,
  COLLEGE_TIMING,
  LEADERSHIP,
  DEPARTMENTS,
  PROGRAMMES,
  PLACEMENTS,
  RECRUITERS,
  TODAY_DAY_ORDER,
  THIRUKKURAL_TODAY,
  ANNOUNCEMENTS,
} from '../data/collegeData';

export type Language = 'en' | 'ta';

export interface BotResponse {
  answer: string;
  sourceTopic?: string;
  category?: string;
  isDirectMatch?: boolean;
  suggestedFollowUps?: string[];
  switchedLanguage?: Language;
  image?: string;
  imageCaption?: string;
  imageSubcaption?: string;
}

export function containsTamil(text: string): boolean {
  return /[\u0B80-\u0BFF]/.test(text);
}

const COORDINATORS_AND_OFFICERS = [
  {
    name: 'Dr. C. Hema',
    roles: 'Central Librarian, Presiding Officer (Internal Complaints Committee / ICC) & Counselling Cell Coordinator',
    dept: 'Harvey Central Library',
    contact: 'library@maduracollege.edu.in / icc@maduracollege.edu.in',
  },
  {
    name: 'Dr. P.S. Hari Krishnan',
    roles: 'Convenor, Anti-Ragging Cell & Squad',
    dept: 'Campus Safety & Discipline',
    contact: 'Toll-Free 1800-180-5522 / antiragging@maduracollege.edu.in',
  },
  {
    name: 'Dr. S. V. Karthikeyan',
    roles: 'NCC Officer (National Cadet Corps)',
    dept: 'Department of Chemistry',
    contact: 'NCC Office, Central Campus',
  },
  {
    name: 'Dr. K. Kathirvelpandian',
    roles: 'Director of Physical Education & Sports, Students’ Counselling Cell Coordinator',
    dept: 'Physical Education & Sports',
    contact: 'Sports Pavilion & Counselling Cell',
  },
  {
    name: 'Dr. S. Selvakumar & Dr. S. Krithika',
    roles: 'Youth Red Cross (YRC) Coordinators (2 Units — 100 Volunteers)',
    dept: 'Department of Commerce',
    contact: 'Part-V Extension Office',
  },
  {
    name: 'Dr. M. Rabert, Dr. A. Karuppusamy, Dr. M. Hazmath Farzana & Dr. M. Bhavithra',
    roles: 'NSS Programme Officers (Boys Units 11 & 12, Girls Units 10 & 217)',
    dept: 'National Service Scheme (NSS)',
    contact: 'Part-V Extension Office',
  },
  {
    name: 'Dr. C. Thangapandi & Dr. P. Kannan',
    roles: 'Students’ Counselling Cell Coordinators (along with Dr. C. Hema & Dr. K. Kathirvelpandian)',
    dept: 'Student Welfare & Counselling',
    contact: 'Students’ Counselling Cell',
  },
  {
    name: 'Dr. S. Karuppusamy',
    roles: 'Deputy Controller of Examinations (Deputy COE) & Head, Department of Botany',
    dept: 'Examination Wing & Botany',
    contact: 'coe@maduracollege.edu.in / botany.karuppusamy@maduracollege.edu.in',
  },
];

export function answerCollegeQuery(userQuery: string, currentLang: Language = 'en'): BotResponse {
  const raw = userQuery.trim();
  const query = raw.toLowerCase();

  // 1. Explicit language switches
  if (/^(தமிழ்|tamil|switch to tamil|change to tamil|tamil medium|tamizh)$/i.test(query) || query === 'தமிழ்' || query.includes('தமிழில்')) {
    return {
      answer: "வணக்கம்! 🙏 இனி நமது உரையாடல் **தமிழில்** தொடரும்.\n\nகல்லூரி வாழ்க்கை, தேர்வுகள், ஆசிரியர்கள், விடுப்பு விதிகள் அல்லது சேர்க்கை தொடர்பாக எதை வேண்டுமானாலும் இயல்பாகக் கேளுங்கள் — நான் உடனடியாக உதவுகிறேன்!",
      category: "மொழி மாற்றம்",
      switchedLanguage: 'ta',
      suggestedFollowUps: [
        "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள் யார்?",
        "🩺 CIA தேர்வு தவறினால் Retest எழுதலாமா?",
        "⚠️ வருகை 75% கீழ் இருந்தால் என்ன ஆகும்?",
        "🚌 Bonafide / TC / பஸ் பாஸ் பெறுவது எப்படி?"
      ]
    };
  }

  if (/^(english|ஆங்கிலம்|switch to english|change to english|eng)$/i.test(query) || query.includes('english-ல்')) {
    return {
      answer: "Hello! 🙏 Switched to **English** mode.\n\nAsk me anything students run into on campus — from contacting our Principal or club coordinators, handling missed internal exams, condonation fees, to department HODs, placements, or SF timings!",
      category: "Language Switched",
      switchedLanguage: 'en',
      suggestedFollowUps: [
        "👨‍🎓 Who is our Principal & Coordinators?",
        "🩺 Absent for internal test — can I write retest?",
        "⚠️ Attendance below 75% — what happens?",
        "🚌 How to get Bonafide, TC or Bus Pass?"
      ]
    };
  }

  const isTamil =
    currentLang === 'ta' ||
    containsTamil(raw) ||
    /\b(vanakkam|eppadi|irukinga|enna|eppo|evalo|solunga|neram|padipu|kattanam|yaar|mudhalvar)\b/i.test(query);

  const effectiveLang: Language = isTamil ? 'ta' : 'en';

  if (!query) {
    return effectiveLang === 'ta'
      ? {
          answer: "வணக்கம்! மதுரைக் கல்லூரி வளாக வழிகாட்டியிடம் எதைப் பற்றியும் கேளுங்கள் — முதல்வர், துறைத் தலைவர்கள், ஒருங்கிணைப்பாளர்கள், தேர்வு விதிகள் அல்லது வேலைவாய்ப்பு விவரங்கள் என உடனடியாகப் பதிலளிக்கிறேன்!",
          suggestedFollowUps: [
            "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள் யார்?",
            "🩺 CIA தேர்வு தவறினால் Retest எழுதலாமா?",
            "🕒 SF நேரம் என்ன?",
            "💼 வேலைவாய்ப்பு நிறுவனங்கள்"
          ]
        }
      : {
          answer: "Hello! Ask me anything about campus life at The Madura College — our Principal, department HODs, coordinators, missed internal retests, attendance, or placements!",
          suggestedFollowUps: [
            "👨‍🎓 Who is our Principal & Coordinators?",
            "🩺 Absent for internal test — can I write retest?",
            "⚠️ Attendance below 75% — what happens?",
            "🚌 How to get Bonafide, TC or Bus Pass?"
          ]
        };
  }

  // ==========================================
  // SHARED ENTITY DETECTION (WORKS IN BOTH EN & TA)
  // ==========================================

  // A. Principal query (always attach Principal's photo & complete credentials!)
  const asksPrincipal = /\b(principal|head of institution|head of the institution|xavier|j\.?\s*suresh|mudhalvar)\b/i.test(query) ||
    /முதல்வர்|பிரின்சிபால்|சேவியர்/.test(query);

  // If specifically asking ONLY about Principal (and not asking for full coordinator list too)
  const asksCoordinatorsOrOfficers = /\b(coordinator|co-ordinator|coordinators|convenor|officer|ncc|nss|yrc|counselling|counseling|icc|anti-ragging|anti ragging|sports director|librarian|hema|karthikeyan|hari krishnan|selvakumar|krithika|rabert|hazmath|bhavithra|kathirvelpandian|thangapandi|kannan)\b/i.test(query) ||
    /ஒருங்கிணைப்பாளர்|அலுவலர்|நூலகர்/.test(query);

  if (asksPrincipal && asksCoordinatorsOrOfficers) {
    if (effectiveLang === 'ta') {
      return {
        answer: `👨‍🎓 **மதுரைக் கல்லூரியின் முதல்வர் & முக்கிய ஒருங்கிணைப்பாளர்கள்:**\n\n**கல்லூரி முதல்வர் (Principal):**\n• **${LEADERSHIP.principal.name}**, ${LEADERSHIP.principal.qualification}\n• மின்னஞ்சல்: ${COLLEGE_INFO.principalEmail} | தொலைபேசி: ${COLLEGE_INFO.phone}\n\n**முக்கிய ஒருங்கிணைப்பாளர்கள் & அலுவலர்கள் (Coordinators & Officers):**\n• **மத்திய நூலகர் & ICC தலைவர்:** முனைவர் சி. ஹேமா (Dr. C. Hema)\n• **மாணவர் ஆலோசனை மையம் (Counselling Cell):** Dr. C. ஹேமா, Dr. C. தங்கபாண்டி, Dr. P. கண்ணன், Dr. K. கதிர்வேல்பாண்டியன்\n• **ராகிங் தடுப்புக் குழு (Anti-Ragging Convenor):** Dr. P.S. ஹரி கிருஷ்ணன் (உதவி எண்: 1800-180-5522)\n• **NCC அலுவலர்:** Dr. S. V. கார்த்திகேயன் (வேதியியல் துறை)\n• **NSS திட்ட அலுவலர்கள்:** Dr. M. ராபர்ட், Dr. A. கருப்புசாமி, Dr. M. ஹஸ்மத் ஃபர்சானா, Dr. M. பவித்ரா\n• **YRC ஒருங்கிணைப்பாளர்கள்:** Dr. S. செல்வகுமார் & Dr. S. கிருத்திகா (வணிகவியல்)\n• **உடற்கல்வி இயக்குநர்:** Dr. K. கதிர்வேல்பாண்டியன்\n• **துணைத் தேர்வு கட்டுப்பாட்டாளர் (Deputy COE):** Dr. S. கருப்புசாமி (தாவரவியல்)`,
        category: "தலைமை & ஒருங்கிணைப்பாளர்கள்",
        image: LEADERSHIP.principal.image,
        imageCaption: LEADERSHIP.principal.name,
        imageSubcaption: `முதல்வர் • ${LEADERSHIP.principal.qualification}`,
        isDirectMatch: true,
        suggestedFollowUps: [
          "🏛️ நிர்வாகக் குழு (President & Secretary)",
          "👩‍🏫 துறைத் தலைவர்கள் (HODs) பட்டியல்",
          "🩺 CIA தேர்வு தவறினால் Retest எழுதலாமா?"
        ]
      };
    }
    return {
      answer: `👨‍🎓 **Principal, Key Coordinators & Campus Officers:**\n\n**Head of the Institution (Principal):**\n• **${LEADERSHIP.principal.name}**, ${LEADERSHIP.principal.qualification}\n• Office: Main Administrative Block | ${COLLEGE_INFO.principalEmail} | ${COLLEGE_INFO.phone}\n\n**Campus Coordinators & Officers:**\n${COORDINATORS_AND_OFFICERS.map(c => `• **${c.name}** — ${c.roles} *(${c.contact})*`).join('\n')}`,
      category: "Leadership & Coordinators",
      image: LEADERSHIP.principal.image,
      imageCaption: LEADERSHIP.principal.name,
      imageSubcaption: `Principal • ${LEADERSHIP.principal.qualification}`,
      isDirectMatch: true,
      suggestedFollowUps: [
        "🏛️ Management Board (President & Secretary)",
        "👩‍🏫 Department HODs Directory",
        "🩺 Absent for internal test — can I write retest?"
      ]
    };
  }

  if (asksPrincipal) {
    if (effectiveLang === 'ta') {
      return {
        answer: `மதுரைக் கல்லூரியின் (தன்னாட்சி) முதல்வர் **${LEADERSHIP.principal.name}** (${LEADERSHIP.principal.qualification}) ஆவார்.\n\n• **அலுவலகம்:** முதல்வர் அலுவலகம், பிரதான நிர்வாகக் கட்டிடம்\n• **மின்னஞ்சல்:** ${COLLEGE_INFO.principalEmail}\n• **தொலைபேசி:** ${COLLEGE_INFO.phone}\n\n*"${LEADERSHIP.principal.message}"*\n\nமேலும் **கல்லூரி நிர்வாகக் குழு** தலைவர் **திரு. S. ரத்தினவேலு (President)** மற்றும் செயலாளர் **திரு. S. நடனகோபால் (Secretary)** தலைமையில் செயல்படுகிறது.`,
        category: "கல்லூரி முதல்வர்",
        image: LEADERSHIP.principal.image,
        imageCaption: LEADERSHIP.principal.name,
        imageSubcaption: `முதல்வர் • ${LEADERSHIP.principal.qualification}`,
        isDirectMatch: true,
        suggestedFollowUps: [
          "👨‍🎓 முக்கிய ஒருங்கிணைப்பாளர்கள் யார்?",
          "🏛️ நிர்வாகக் குழு உறுப்பினர்கள் யார்?",
          "👩‍🏫 துறைத் தலைவர்கள் (HODs) யார்?"
        ]
      };
    }
    return {
      answer: `The Principal of The Madura College (Autonomous) is **${LEADERSHIP.principal.name}**, ${LEADERSHIP.principal.qualification}.\n\n• **Office:** Principal's Office, Main Administrative Block\n• **Email:** ${COLLEGE_INFO.principalEmail}\n• **Phone:** ${COLLEGE_INFO.phone}\n\n> *"${LEADERSHIP.principal.message}"*\n\nFor academic coordination, **Dr. S. Karuppusamy** serves as Deputy COE, and **Dr. A. Xavier** leads our 22 departments alongside our Management Board (President: **Sri. S. Rethinavelu**, Secretary: **Sri. S. Natanagopal**).`,
      category: "Principal & Leadership",
      image: LEADERSHIP.principal.image,
      imageCaption: LEADERSHIP.principal.name,
      imageSubcaption: `Principal • ${LEADERSHIP.principal.qualification}`,
      isDirectMatch: true,
      suggestedFollowUps: [
        "👥 Who are the Coordinators & Club Officers?",
        "🏛️ Management Board (President & Secretary)",
        "👩‍🏫 Who are the Department HODs?"
      ]
    };
  }

  if (asksCoordinatorsOrOfficers) {
    if (effectiveLang === 'ta') {
      return {
        answer: `👥 **கல்லூரி ஒருங்கிணைப்பாளர்கள் & சிறப்புக் குழு அலுவலர்கள்:**\n\n• **மத்திய நூலகர் & ICC (பெண்கள் பாதுகாப்பு) தலைவர்:** Dr. C. ஹேமா (${COLLEGE_INFO.email})\n• **மாணவர் ஆலோசனை மைய ஒருங்கிணைப்பாளர்கள் (Counselling Cell):** Dr. C. ஹேமா, Dr. C. தங்கபாண்டி, Dr. P. கண்ணன், Dr. K. கதிர்வேல்பாண்டியன்\n• **ராகிங் தடுப்புக் குழு ஒருங்கிணைப்பாளர் (Anti-Ragging Convenor):** Dr. P.S. ஹரி கிருஷ்ணன் (24x7 உதவி எண்: **1800-180-5522**)\n• **NCC அலுவலர்:** Dr. S. V. கார்த்திகேயன் (வேதியியல் துறை)\n• **NSS திட்ட அலுவலர்கள்:** Dr. M. ராபர்ட் (ஆண்கள் 12), Dr. A. கருப்புசாமி (ஆண்கள் 11), Dr. M. ஹஸ்மத் ஃபர்சானா (பெண்கள் 10), Dr. M. பவித்ரா (பெண்கள் 217)\n• **YRC (இளைஞர் செஞ்சிலுவைச் சங்கம்) ஒருங்கிணைப்பாளர்கள்:** Dr. S. செல்வகுமார் & Dr. S. கிருத்திகா (வணிகவியல்)\n• **உடற்கல்வி & விளையாட்டு இயக்குநர்:** Dr. K. கதிர்வேல்பாண்டியன்\n• **துணைத் தேர்வு கட்டுப்பாட்டாளர் (Deputy COE):** Dr. S. கருப்புசாமி (தாவரவியல் துறை)`,
        category: "ஒருங்கிணைப்பாளர்கள்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "👨‍🎓 கல்லூரி முதல்வர் யார்?",
          "👩‍🏫 துறைத் தலைவர்கள் (HODs) யார்?",
          "🩺 விடுப்பு அல்லது OD விண்ணப்பிப்பது எப்படி?"
        ]
      };
    }
    return {
      answer: `👥 **Campus Coordinators, Convenors & Programme Officers:**\n\n${COORDINATORS_AND_OFFICERS.map(c => `• **${c.name}** — ${c.roles}\n  *(${c.dept} • ${c.contact})*`).join('\n')}\n\nEvery student is also paired with a personal **Faculty Mentor (1:20 ratio)** within their department for academic and personal guidance!`,
      category: "Coordinators & Officers",
      isDirectMatch: true,
      suggestedFollowUps: [
        "👨‍🎓 Who is our Principal?",
        "👩‍🏫 Department HODs List",
        "🩺 How do I apply for OD or Medical Leave?"
      ]
    };
  }

  // B. Management Board / President / Secretary / Treasurer
  if (/\b(management|board|board member|president|vice president|secretary|treasurer|rethinavelu|jegatheesan|natanagopal|anand|lakshmi shankar|srinivasan|valliappan)\b/i.test(query) ||
      /நிர்வாகக் குழு|தலைவர்|செயலாளர்|பொருளாளர்/.test(query)) {
    const keyLeaders = LEADERSHIP.boardMembers.slice(0, 4);
    const otherMembers = LEADERSHIP.boardMembers.slice(4).map(m => m.name).join(', ');
    if (effectiveLang === 'ta') {
      return {
        answer: `🏛️ **மதுரைக் கல்லூரி நிர்வாகக் குழு (The Madura College Board — Est. 1905):**\n\n${keyLeaders.map(m => `• **${m.role}:** ${m.name}`).join('\n')}\n\n**நிர்வாகக் குழு உறுப்பினர்கள்:**\n• ${otherMembers}\n\n**கல்லூரி முதல்வர்:** ${LEADERSHIP.principal.name} (${LEADERSHIP.principal.qualification})`,
        category: "நிர்வாகக் குழு",
        isDirectMatch: true,
        suggestedFollowUps: [
          "👨‍🎓 கல்லூரி முதல்வர் விவரம்",
          "👥 ஒருங்கிணைப்பாளர்கள் & அலுவலர்கள்",
          "👩‍🏫 துறைத் தலைவர்கள் (HODs)"
        ]
      };
    }
    return {
      answer: `🏛️ **The Madura College Board of Management (Regd. 1905):**\n\n${keyLeaders.map(m => `• **${m.role}:** ${m.name}`).join('\n')}\n\n**Board Members:**\n• ${otherMembers}\n\n**Principal:** ${LEADERSHIP.principal.name} (${LEADERSHIP.principal.qualification}) — leads day-to-day academic governance alongside the Governing Body, Academic Council, and IQAC.`,
      category: "Board of Management",
      isDirectMatch: true,
      suggestedFollowUps: [
        "👨‍🎓 Principal's Message & Contact",
        "👥 Who are the Campus Coordinators?",
        "👩‍🏫 Department HODs List"
      ]
    };
  }

  // C. Department HODs & Faculty Lookup (including specific department queries!)
  const matchedDept = DEPARTMENTS.find(d => {
    const deptShort = d.name.toLowerCase().replace('department of ', '');
    return query.includes(deptShort) || query.includes(d.code.toLowerCase()) || query.includes(d.headOfDepartment.toLowerCase());
  });

  if (/\b(hod|head of department|faculty|professor|teachers|staff)\b/i.test(query) || /துறைத் தலைவர்|பேராசிரியர்/.test(query) || matchedDept) {
    if (matchedDept && (/\b(hod|head|who|faculty|teacher|professor|lab|research|about|details)\b/i.test(query) || /யார்|தலைவர்|விவரம்/.test(query))) {
      if (effectiveLang === 'ta') {
        return {
          answer: `🏫 **${matchedDept.name} (${matchedDept.code}):**\n\n• **துறைத் தலைவர் (HOD):** **${matchedDept.headOfDepartment}**\n• **துவக்கப்பட்ட ஆண்டு:** ${matchedDept.established} (${matchedDept.stream})\n• **ஆசிரியர்கள் எண்ணிக்கை:** ${matchedDept.facultyCount} பேராசிரியர்கள்\n• **வழங்கப்படும் படிப்புகள்:** ${matchedDept.programmesOffered.join(', ')}\n• **ஆராய்ச்சித் துறை:** ${matchedDept.researchFocus}${matchedDept.labFacilities ? `\n• **ஆய்வகங்கள்:** ${matchedDept.labFacilities.join(', ')}` : ''}`,
          category: "துறை & HOD",
          isDirectMatch: true,
          suggestedFollowUps: [
            "👩‍🏫 அனைத்து துறைத் தலைவர்கள்",
            "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள்",
            "🕒 SF & Aided நேரங்கள்"
          ]
        };
      }
      return {
        answer: `🏫 **${matchedDept.name}** *(Code: ${matchedDept.code} • Est. ${matchedDept.established})*\n\n• **Head of Department (HOD):** **${matchedDept.headOfDepartment}**\n• **Stream & Faculty:** ${matchedDept.stream} • ${matchedDept.facultyCount} Faculty Members\n• **Programmes Offered:** ${matchedDept.programmesOffered.join(', ')}\n• **Research Focus:** ${matchedDept.researchFocus}${matchedDept.labFacilities ? `\n• **Specialized Labs:** ${matchedDept.labFacilities.join(', ')}` : ''}\n\n${matchedDept.description}`,
        category: "Department & HOD",
        isDirectMatch: true,
        suggestedFollowUps: [
          "👩‍🏫 List all Department HODs",
          "👨‍🎓 Principal & Coordinators",
          "💼 Placement Recruiters"
        ]
      };
    }

    // List all HODs and key faculty
    if (effectiveLang === 'ta') {
      return {
        answer: `👩‍🏫 **முக்கிய துறைத் தலைவர்கள் (HODs) & பேராசிரியர்கள்:**\n\n${DEPARTMENTS.map(d => `• **${d.name.replace('Department of ', '')}:** ${d.headOfDepartment}`).join('\n')}\n\n**கல்லூரி முதல்வர்:** ${LEADERSHIP.principal.name} | **துணைத் தேர்வு கட்டுப்பாட்டாளர்:** Dr. S. கருப்புசாமி | **இயற்பியல் பேராசிரியர்:** Dr. J. சுரேஷ்`,
        category: "துறைத் தலைவர்கள்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள்",
          "💻 SF பாடப்பிரிவுகள்",
          "🔬 ஆராய்ச்சி மையங்கள்"
        ]
      };
    }
    return {
      answer: `👩‍🏫 **Department Heads (HODs) & Academic Leaders:**\n\n${DEPARTMENTS.map(d => `• **${d.name}:** ${d.headOfDepartment} *(${d.facultyCount} faculty)*`).join('\n')}\n\n**Principal:** ${LEADERSHIP.principal.name} | **Deputy COE:** Dr. S. Karuppusamy (Botany) | **Senior Physics Faculty:** Dr. J. Suresh`,
      category: "Department HODs",
      isDirectMatch: true,
      suggestedFollowUps: [
        "👨‍🎓 Who is our Principal & Coordinators?",
        "🏛️ Management Board Members",
        "💻 Tell me about Computer Science Dept"
      ]
    };
  }

  // D. Specific Degree / Course Queries (e.g. "bsc cs seats", "bcom ca eligibility", "msc cs")
  const matchedProg = PROGRAMMES.find(p => {
    const norm = p.name.toLowerCase().replace(/\./g, '');
    const qNorm = query.replace(/\./g, '');
    return (
      qNorm.includes(norm) ||
      qNorm.includes(p.code.toLowerCase()) ||
      (qNorm.includes('bcom ca') && p.id === 'ug-bcom-ca') ||
      (qNorm.includes('bsc cs') && p.id === 'ug-bsc-cs') ||
      (qNorm.includes('msc cs') && p.id === 'pg-msc-cs')
    );
  });

  if (matchedProg) {
    const progDept = DEPARTMENTS.find(d => d.name === matchedProg.department);
    if (effectiveLang === 'ta') {
      return {
        answer: `🎓 **${matchedProg.name}** *(${matchedProg.code} • ${matchedProg.stream})*\n\n• **துறை:** ${matchedProg.department}${progDept ? ` (HOD: **${progDept.headOfDepartment}**)` : ''}\n• **கால அளவு:** ${matchedProg.duration}\n• **இடங்கள்:** ${matchedProg.seats ? `${matchedProg.seats} இடங்கள்` : 'ஆராய்ச்சிப் பிரிவு'}\n• **தகுதி:** ${matchedProg.eligibility}\n• **வகுப்பு நேரம்:** ${matchedProg.stream === 'Self-Finance' ? 'காலை 08:45 AM – 02:15 PM (SF)' : 'காலை 09:45 AM – 03:15 PM (Aided)'}\n\n${matchedProg.description}`,
        category: "பாடப்பிரிவு விவரம்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🕒 SF & Aided நேரங்கள்",
          "📋 சேர்க்கை நடைமுறைகள்",
          "💼 வேலைவாய்ப்பு விவரங்கள்"
        ]
      };
    }
    return {
      answer: `🎓 **${matchedProg.name}** *(${matchedProg.code} • ${matchedProg.stream} Stream)*\n\n• **Department:** ${matchedProg.department}${progDept ? ` (HOD: **${progDept.headOfDepartment}**)` : ''}\n• **Duration:** ${matchedProg.duration}\n• **Sanctioned Intake:** ${matchedProg.seats ? `${matchedProg.seats} Seats` : 'Research Quota'}\n• **Eligibility:** ${matchedProg.eligibility}\n• **Daily Class Timing:** ${matchedProg.stream === 'Self-Finance' ? `${COLLEGE_TIMING.sf} (Morning Shift)` : `${COLLEGE_TIMING.aided} (Day Shift)`}\n• **Key Highlights:** ${matchedProg.highlights.join(' • ')}\n\n${matchedProg.description}`,
      category: "Course Details",
      isDirectMatch: true,
      suggestedFollowUps: [
        "👩‍🏫 Who is the HOD for this department?",
        "📋 Documents needed for Admission",
        "💼 Top Recruiters & Highest Package"
      ]
    };
  }

  // E. Today's Day Order / Thirukkural / Latest Circulars
  if (/\b(day order|today order|today|thirukkural|kural|circular|notice|hall ticket|news|announcement)\b/i.test(query) ||
      /இன்று|திருக்குறள்|அறிவிப்பு|ஹால் டிக்கெட்/.test(query)) {
    const latestNotices = ANNOUNCEMENTS.slice(0, 3)
      .map(a => `• **${a.date} [${a.badge}]:** ${a.title}`)
      .join('\n');

    if (effectiveLang === 'ta') {
      return {
        answer: `📅 **இன்றைய வளாகத் தகவல் (${TODAY_DAY_ORDER.dayOrder}):**\n\n• **நடப்பு நாள் வரிசை:** **${TODAY_DAY_ORDER.dayOrder}** — ${TODAY_DAY_ORDER.session} (*${TODAY_DAY_ORDER.status}*)\n\n**இன்றைய திருக்குறள் (குறள் ${THIRUKKURAL_TODAY.kuralNo}):**\n> *"${THIRUKKURAL_TODAY.tamil}"*\n> ${THIRUKKURAL_TODAY.explanation}\n\n**சமீபத்திய முக்கிய அறிவிப்புகள்:**\n${latestNotices}`,
        category: "இன்றைய வளாக செய்தி",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🕒 SF நேரம் (காலை 8:45)",
          "🩺 CIA தேர்வு தவறினால் Retest எழுதலாமா?",
          "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள் யார்?"
        ]
      };
    }
    return {
      answer: `📅 **Today on Campus (${TODAY_DAY_ORDER.dayOrder}):**\n\n• **Active Schedule:** **${TODAY_DAY_ORDER.dayOrder}** • ${TODAY_DAY_ORDER.session} *(${TODAY_DAY_ORDER.status})*\n\n**Thought of the Day — Thirukkural #${THIRUKKURAL_TODAY.kuralNo}:**\n> *"${THIRUKKURAL_TODAY.tamil}"*\n> ${THIRUKKURAL_TODAY.explanation}\n\n**Latest Campus Circulars:**\n${latestNotices}`,
      category: "Live Campus Bulletin",
      isDirectMatch: true,
      suggestedFollowUps: [
        "🕒 SF Timings (8:45 AM)",
        "🩺 Absent for internal test — can I write retest?",
        "👨‍🎓 Who is our Principal & Coordinators?"
      ]
    };
  }

  // F. REAL STUDENT SITUATION: Missed internal test / Fever / Retest
  if (/\b(retest|re-test|missed test|absent.*test|absent.*cia|absent.*internal|fever|sick.*test|medical.*test|improve.*cia|improve.*internal)\b/i.test(query) ||
      /மறுதேர்வு|தவறினால்|காய்ச்சல்|retest/i.test(query)) {
    if (effectiveLang === 'ta') {
      return {
        answer: `🩺 **மருத்துவக் காரணம் / அவசர நிலையில் CIA தேர்வு தவறினால் Retest எழுதலாமா?**\n\n**ஆம், எழுதலாம்!** ஆனால் முக்கியமான விதிமுறைகள் உள்ளன:\n\n1. **எப்போது அனுமதி?** உண்மையான மருத்துவக் காரணம் (அல்லது அவசர நிலை / அதிகாரப்பூர்வ OD) இருந்தால் மட்டுமே Retest அனுமதிக்கப்படும்.\n2. **எப்படி விண்ணப்பிப்பது?** கல்லூரி **Retest Application Form** பூர்த்தி செய்து, அங்கீகரிக்கப்பட்ட **மருத்துவச் சான்றிதழ் (Medical Certificate)** இணைத்து உங்கள் **Mentor (வழிகாட்டி) → துறைத் தலைவர் (HOD) → முதல்வர் (${LEADERSHIP.principal.name})** ஆகியோரிடம் ஒப்புதல் பெற வேண்டும்.\n3. **காலக்கெடு:** அதே பருவத்திலேயே (Odd Sem: அக்டோபர் 14–16 | Even Sem: மார்ச் 30–ஏப்ரல் 6) Retest நடத்தப்படும்.\n\n⚠️ **கவனிக்கவும்:** பருவ இறுதியில் கணக்கிடப்படும் CIA மதிப்பெண்ணே இறுதியானது; பருவம் முடிந்த பிறகு அதை உயர்த்த முடியாது.`,
        category: "CIA & Retest வழிகாட்டி",
        isDirectMatch: true,
        suggestedFollowUps: [
          "⚠️ வருகை 75% கீழ் இருந்தால் என்ன ஆகும்?",
          "📝 CIA 25 மதிப்பெண் எப்படி கணக்கிடப்படுகிறது?",
          "🚌 Bonafide / TC / பஸ் பாஸ் பெறுவது எப்படி?"
        ]
      };
    }
    return {
      answer: `🩺 **Missed an Internal (CIA) Test? Here is How Retest Works:**\n\nYes, you can apply for a **Retest** if you missed a centralized CIA test due to genuine medical or emergency reasons:\n\n1. **Submit Documentary Proof:** Fill out the **Retest Application Form** and attach an official **Medical Certificate** (or approved OD proof).\n2. **Approval Chain:** Get signatures from your **Faculty Mentor (1:20)** → **Department HOD** → **Principal (${LEADERSHIP.principal.name})** within the same semester.\n3. **Retest Window:** Conducted right after CIA-II (typically mid-October in Odd Sem & late March/early April in Even Sem).\n\n⚠️ **Important:** Once the semester ends, your CIA score (out of 25) is **final** and cannot be improved later—so always apply for Retest before the semester closes!`,
      category: "Student Retest Guide",
      isDirectMatch: true,
      suggestedFollowUps: [
        "⚠️ Attendance is 65–74% — can I write exam?",
        "📊 How is CIA 25 marks split?",
        "📝 How does Revaluation / Supplementary work?"
      ]
    };
  }

  // G. REAL STUDENT SITUATION: Low attendance / 68% / condonation / OD / leave
  if (/\b(below 75|under 75|less than 75|65%|68%|70%|shortage|condonation|repeat|detained|on duty|od|leave|sick leave|medical leave)\b/i.test(query) ||
      /குறைவாக|அபராதம்|விடுப்பு|65|74/.test(query)) {
    if (effectiveLang === 'ta') {
      return {
        answer: `⚠️ **வருகைப்பதிவு 75%-க்கு கீழ் இருந்தால் என்ன ஆகும்? (நடைமுறைத் தீர்வு)**\n\n• **75% மற்றும் அதற்கு மேல்:** எந்தத் தடையுமின்றி நேரடியாகப் பருவத் தேர்வு எழுதலாம்.\n• **65% முதல் 74% வரை:** மருத்துவக் காரணம் அல்லது OD (விளையாட்டு / NSS / NCC) இருந்தால், வருகைக் குழுவின் அனுமதியுடன் **அபராதக் கட்டணம் (Condonation Fine)** செலுத்தித் தேர்வு எழுத அனுமதி கிடைக்கும்.\n• **65%-க்கு கீழ்:** தேர்வு எழுத **கண்டிப்பாக அனுமதி கிடைக்காது** — படிப்புக் காலம் முடிந்தபின் அந்தப் பாடத்தை மீண்டும் (**Repeat Course**) படிக்க வேண்டும்.\n\n**விடுப்பு & OD விதி:**\n• விடுப்பு எடுத்த **3 நாட்களுக்குள்** Leave/OD படிவத்துடன் (Medical Certificate அல்லது பங்கேற்பு சான்றிதழ்) உங்கள் Mentor & HOD-விடம் சமர்ப்பிக்க வேண்டும்.\n• **அதிகபட்ச OD வரம்பு:** Zonal Sports: 10 நாட்கள் | State/Univ: 16 நாட்கள் | NSS/NCC: 35 நாட்கள் | Internship: முழுக் காலம்.`,
        category: "வருகைப்பதிவு தீர்வு",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🩺 CIA தேர்வு தவறினால் Retest எழுதலாமா?",
          "👥 NCC / NSS அலுவலர்கள் யார்?",
          "📝 CIA 25 மதிப்பெண்களில் வருகை மார்க் எவ்வளவு?"
        ]
      };
    }
    return {
      answer: `⚠️ **What Happens If Your Attendance Drops Below 75%?**\n\nHere is exactly how attendance is handled per course every hour:\n\n• **75% & Above:** Cleared directly for End-Semester Exams (+ earns 3 to 5 bonus CIA attendance marks!).\n• **65% to 74% (Condonation Zone):** If backed by genuine **Medical or On-Duty (OD)** grounds, the Attendance Committee can allow you to sit for exams after paying a **Condonation Fine**.\n• **Below 65%:** **Not permitted** to write that semester’s exam—you must **Repeat the Course** after completing your degree duration (3 yrs UG / 2 yrs PG).\n\n**How to Protect Your Attendance:**\n• Apply for Medical Leave or OD within **3 days** of absence (attach Medical Certificate or Participation Certificate) via your **Mentor (1:20)** and **HOD**.\n• **Max OD Limits/Sem:** Sports Zonal (10 days), University/State (16 days), NSS/NCC (35 days), Internship (Full duration).`,
      category: "Attendance & Condonation",
      isDirectMatch: true,
      suggestedFollowUps: [
        "🩺 Absent for internal test — can I write retest?",
        "👥 Who are the NCC, NSS & YRC Officers?",
        "📊 How many CIA marks do I get for 95% attendance?"
      ]
    };
  }

  // H. REAL STUDENT SITUATION: Bonafide, TC, Conduct Certificate, Bus Pass
  if (/\b(bonafide|tc|transfer certificate|conduct certificate|bus pass|tnstc|concession|certificate|forms)\b/i.test(query) ||
      /போனபைட்|டிசி|பஸ் பாஸ்|சான்றிதழ்|படிவம்/.test(query)) {
    if (effectiveLang === 'ta') {
      return {
        answer: `🚌 **Bonafide, TC, Conduct Certificate & இலவச பேருந்து பாஸ் பெறுவது எப்படி?**\n\n1. **Bonafide / Course / TC / Conduct சான்றிதழ்:**\n   • கல்லூரி **Students' Request Form** பூர்த்தி செய்து, உங்கள் அடையாள அட்டை (ID Card) நகலுடன் **முதல்வர் அலுவலகத்தில் (Principal's Office)** சமர்ப்பிக்க வேண்டும்.\n2. **TNSTC இலவச / சலுகைக் கட்டணப் பேருந்து பாஸ் (Bus Pass Concession):**\n   • கல்லூரி **பேருந்து சலுகைக் கட்டண அனுமதிப் படிவத்தைப் (TNSTC Bus Pass Concession Form)** பூர்த்தி செய்து, வீட்டு முகவரிச் சான்றுடன் அலுவலகத்தில் கையொப்பம் பெற்று, **தமிழ்நாடு அரசுப் போக்குவரத்துக் கழகம் (TNSTC மதுரை கோட்டம்)** கிளை மேலாளரிடம் சமர்ப்பிக்க வேண்டும்.`,
        category: "மாணவர் சேவைகள்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "💰 கட்டணம் தாமதமாகக் கட்டினால் என்ன ஆகும்?",
          "👨‍🎓 முதல்வர் அலுவலக தொடர்பு எண்",
          "🎓 கல்வி உதவித்தொகை (Scholarships)"
        ]
      };
    }
    return {
      answer: `🚌 **How to Get Bonafide, TC, Conduct Certificate & Free Bus Pass:**\n\n1. **Bonafide, Course, Transfer (TC), or Conduct Certificate:**\n   • Submit the **Students' Request Form** along with your College ID copy at the **Principal's Office** (Main Administrative Block).\n2. **TNSTC Free / Concession Bus Pass:**\n   • Collect and fill out the **TNSTC Bus Pass Concession Form** (பேருந்து சலுகைக் கட்டண அனுமதி படிவம்), get it attested by your Mentor/Principal's Office, and submit it to the **TNSTC Madurai Division Branch Manager** for travel between home and college.`,
      category: "Certificates & Bus Pass",
      isDirectMatch: true,
      suggestedFollowUps: [
        "💰 What happens if semester fees are paid late?",
        "🎓 Available Scholarships & Endowments",
        "👨‍🎓 Who is our Principal & Office Contact?"
      ]
    };
  }

  // I. REAL STUDENT SITUATION: Placements, Companies, Highest Package
  if (/\b(placement|placements|job|jobs|package|salary|lpa|ctc|recruiter|recruiters|companies|tcs|zoho|wipro|infosys|tvs|cognizant|cts|interview|career)\b/i.test(query) ||
      /வேலைவாய்ப்பு|சம்பளம்|நிறுவனம்|நிறுவனங்கள்/.test(query)) {
    const latestStat = PLACEMENTS[0];
    const companyList = RECRUITERS.map(r => r.name).join(', ');
    if (effectiveLang === 'ta') {
      return {
        answer: `💼 **வேலைவாய்ப்புப் பிரிவு (Placement Cell) & முன்னணி நிறுவனங்கள்:**\n\n• **${latestStat.year} சாதனை:** **${latestStat.offers}+ பணி வாய்ப்புகள்** | **${latestStat.participatingCompanies} நிறுவனங்கள்** வருகை\n• **அதிகபட்ச சம்பளம் (Highest Package):** **${latestStat.topPackage}** | சராசரி: **${latestStat.averagePackage}**\n• **வளாகத் தேர்வில் பங்கேற்கும் முக்கிய நிறுவனங்கள்:** ${companyList}\n\n**சிறப்புப் பயிற்சிகள்:**\n• 3 & 4-ஆம் பருவம்: Aptitude & Verbal Ability\n• 5-ஆம் பருவம்: Python, Java, Full-Stack Web, SQL, Tally ERP\n• 6-ஆம் பருவம்: Mock Interviews & Group Discussion (இடம்: Dr. A.P.J. அப்துல் கலாம் பிளாக் | placement@maduracollege.edu.in).`,
        category: "வேலைவாய்ப்பு",
        isDirectMatch: true,
        suggestedFollowUps: [
          "💻 SF கணினி அறிவியல் & B.Com CA விவரம்",
          "🕒 SF நேரம் (காலை 8:45)",
          "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள்"
        ]
      };
    }
    return {
      answer: `💼 **Campus Placements, Packages & Top Recruiters:**\n\n• **Latest Record (${latestStat.year}):** **${latestStat.offers}+ Job Offers** across **${latestStat.participatingCompanies} Recruiting Companies**\n• **Highest Package:** **${latestStat.topPackage}** | **Average Package:** **${latestStat.averagePackage}**\n• **Major Recruiters:** ${companyList}\n\n**How Students Get Trained:**\n• **Sem 3 & 4:** Quantitative Aptitude & Business English\n• **Sem 5:** Python, Java, Full-Stack Web, SQL, Tally ERP & FinTech\n• **Sem 6:** Mock Technical & HR Drives *(Placement Cell, Dr. A.P.J. Abdul Kalam Block • placement@maduracollege.edu.in)*`,
      category: "Placements & Packages",
      isDirectMatch: true,
      suggestedFollowUps: [
        "💻 Self-Finance (SF) Courses & Labs",
        "👩‍🏫 Computer Science & Commerce HODs",
        "🎓 Alumni Association & Endowments"
      ]
    };
  }

  // J. Scholarships & Hostel
  if (/\b(scholarship|scholarships|financial aid|sc\/st|bc\/mbc|moovalur|pudhumai|merit|hostel|mess|room|accommodation|stay|tvs hostel)\b/i.test(query) ||
      /உதவித்தொகை|விடுதி|ஹாஸ்டல்|ஸ்காலர்ஷிப்/.test(query)) {
    if (effectiveLang === 'ta') {
      return {
        answer: `🎓 **கல்வி உதவித்தொகை (Scholarships) & TVS விடுதி வசதி:**\n\n**மாணவர்களுக்கான கல்வி உதவித்தொகைகள்:**\n• **தமிழக அரசு Post-Matric உதவித்தொகை** (SC/ST/SCC மாணவர்களுக்குக் கட்டண விலக்கு)\n• **BC / MBC / DNC நலத்திட்ட உதவித்தொகை**\n• **மூவலூர் ராமாமிர்தம் அம்மையார் (புதுமைப் பெண்) திட்டம்** (அரசுப் பள்ளி மாணவிகளுக்கு மாதம் ₹1,000)\n• **மதுரைக் கல்லூரி பழைய மாணவர் சங்க நன்கொடை (Alumni Endowments)**\n• **மத்திய அரசு National Merit & விளையாட்டு/NCC சலுகைகள்**\n\n**TVS மாணவர் விடுதி (1947 முதல்):**\n• டிவிஎஸ் நிறுவனம் வழங்கிய நன்கொடையில் கட்டப்பட்ட வரலாற்றுச் சிறப்புமிக்க விடுதி — காற்றோட்டமான அறைகள், சைவ/அசைவ உணவு, Wi-Fi, படிப்பறை மற்றும் 24x7 CCTV பாதுகாப்பு உள்ளது.`,
        category: "உதவித்தொகை & விடுதி",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🚌 Bonafide / இலவச பஸ் பாஸ்",
          "💰 கட்டணம் செலுத்தும் கடைசி தேதி",
          "👥 நலக்குழு ஒருங்கிணைப்பாளர்கள் யார்?"
        ]
      };
    }
    return {
      answer: `🎓 **Scholarships, Financial Aid & TVS Hostel:**\n\n**Major Scholarships Available:**\n• **TN Govt. Post-Matric Scholarship:** Tuition waiver & allowance for SC/ST/SCC students\n• **BC / MBC / DNC Welfare Scholarships:** State financial support\n• **Moovalur Ramamirtham Ammaiyar (Pudhumai Penn) Scheme:** ₹1,000/month for eligible girl students from govt. schools\n• **Madura College Alumni Endowments:** Merit-cum-means scholarships sponsored by Alumni Association (Reg. 1945)\n• **Central Sector Merit & Sports/NCC Concessions**\n\n**TVS Hostel (Est. 1947):**\n• Safe residential quarters near the Sports Pavilion with hygienic veg/non-veg mess, Wi-Fi, reading hall, 24/7 CCTV, and deputy wardens. Apply directly to the Hostel Warden after admission.`,
      category: "Scholarships & Hostel",
      isDirectMatch: true,
      suggestedFollowUps: [
        "🚌 How to get Bonafide or TNSTC Bus Pass?",
        "💰 Fee Deadlines & Late Fee Rules",
        "👥 Who are the Welfare & Counselling Coordinators?"
      ]
    };
  }

  // ==========================================
  // TAMIL HANDLER (Remaining Specific Queries)
  // ==========================================
  if (effectiveLang === 'ta') {
    if (/^(வணக்கம்|ஹாய்|ஹலோ|வணக்கங்க|காலை வணக்கம்|மாலை வணக்கம்|vanakkam|hi|hello|hey)\b/i.test(query)) {
      return {
        answer: `வணக்கம்! 🙏 **மதுரைக் கல்லூரி மாணவர் வழிகாட்டி** உங்களை அன்புடன் வரவேற்கிறது!\n\nநமது கல்லூரி முதல்வர் **${LEADERSHIP.principal.name}**, துறைத் தலைவர்கள் (HODs), NCC/NSS/YRC ஒருங்கிணைப்பாளர்கள், அல்லது Retest, 65–74% Condonation, இலவச பேருந்து பாஸ், SF நேரங்கள், வேலைவாய்ப்பு என மாணவர்களுக்குத் தேவையான எதை வேண்டுமானாலும் தமிழில் கேளுங்கள்!`,
        category: "வணக்கம்",
        switchedLanguage: 'ta',
        suggestedFollowUps: [
          "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள் யார்?",
          "🩺 CIA தேர்வு தவறினால் Retest எழுதலாமா?",
          "⚠️ வருகை 75% கீழ் இருந்தால் என்ன ஆகும்?",
          "🕒 SF நேரம் என்ன?"
        ]
      };
    }

    if (/எப்படி இருக்கீங்க|எப்படி இருக்கிறீர்கள்|நலமா|eppadi irukinga/i.test(query)) {
      return {
        answer: "நான் மிக நலமாக இருக்கிறேன், கேட்டதற்கு நன்றி! 😊 உங்கள் படிப்பு மற்றும் கல்லூரிப் பணிகள் எவ்வாறு செல்கின்றன? இன்று நான் உங்களுக்கு என்ன தகவல் தேடித் தரட்டும்?",
        category: "உரையாடல்",
        suggestedFollowUps: [
          "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள்",
          "🩺 Retest & வருகைப்பதிவு விதிகள்",
          "💼 வேலைவாய்ப்பு & அதிகபட்ச சம்பளம்"
        ]
      };
    }

    if (/யார் நீ|நீ யார்|என்ன செய்ய முடியும்|who are you/i.test(query)) {
      return {
        answer: `நான் **மதுரைக் கல்லூரி (தன்னாட்சி) வளாக வழிகாட்டி**! 🎓\n\nகல்லூரி மாணவர் போலவே நீங்கள் என்னிடம் இயல்பாகத் தமிழிலோ அல்லது ஆங்கிலத்திலோ பேசலாம்:\n• முதல்வர் (**${LEADERSHIP.principal.name}**), நிர்வாகக் குழு, HODs & NCC/NSS/YRC ஒருங்கிணைப்பாளர்கள் விவரம்\n• சுயநிதி (SF) & அரசு உதவிபெறும் (Aided) நேரங்கள் மற்றும் பாடப்பிரிவுகள்\n• CIA தேர்வு தவறினால் Retest, வருகை 75%-க்கு கீழ் இருந்தால் Condonation விதிகள்\n• Bonafide, TC, TNSTC பஸ் பாஸ், கல்வி உதவித்தொகை & விடுதி\n• தேர்வு மதிப்பெண்கள், மறுமதிப்பீடு & வேலைவாய்ப்பு தகவல்கள்`,
        category: "அறிமுகம்",
        suggestedFollowUps: [
          "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள் யார்?",
          "👩‍🏫 துறைத் தலைவர்கள் (HODs) பட்டியல்",
          "🕒 SF நேரம் என்ன?"
        ]
      };
    }

    if (/நன்றி|மிக்க நன்றி|ரொம்ப நன்றி|thanks|thank you|tq/i.test(query)) {
      return {
        answer: "மகிழ்ச்சி! 😊 வேறு ஏதேனும் உதவி தேவைப்பட்டால் எப்போது வேண்டுமானாலும் கேளுங்கள். உங்கள் கல்விப் பயணம் சிறக்க வாழ்த்துகள்!",
        category: "நன்றி",
        suggestedFollowUps: [
          "📅 இன்றைய Day Order",
          "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள்",
          "💼 வேலைவாய்ப்பு விவரம்"
        ]
      };
    }

    if (/\b(sf|சுயநிதி)\b.*(நேரம்|டைமிங்|மணி|கால|time|timing|schedule)/i.test(query) ||
        /\b(நேரம்|டைமிங்|மணி)\b.*(sf|சுயநிதி)/i.test(query) ||
        /^(sf நேரம்|சுயநிதி நேரம்|sf timing|time for self finance|time for sf)$/i.test(query)) {
      return {
        answer: `🕒 **சுயநிதிப் பிரிவு (Self-Financed - SF) தினசரி வகுப்பு நேரங்கள்:**\n\n• **மொத்த நேரம்:** காலை **08:45 மணி முதல் மதியம் 02:15 மணி வரை** (காலை ஷிப்ட், 6-நாள் சுழற்சி முறை)\n\n**மணிநேர அட்டவணை:**\n• **1-ஆம் வகுப்பு:** 08:45 – 09:45 AM\n• **2-ஆம் வகுப்பு:** 09:45 – 10:40 AM\n• **காலை இடைவேளை:** 10:40 – 11:00 AM (20 நிமிடங்கள்)\n• **3-ஆம் வகுப்பு:** 11:00 – 12:00 PM\n• **4-ஆம் வகுப்பு:** 12:00 – 01:05 PM\n• **5-ஆம் வகுப்பு:** 01:15 – 02:15 PM\n\n*(அரசு உதவிபெறும் Aided பிரிவு நேரம்: காலை **09:45 AM – 03:15 PM**, மதிய உணவு: 12:40 – 01:20 PM).*`,
        category: "சுயநிதிப் பிரிவு (SF)",
        isDirectMatch: true,
        suggestedFollowUps: [
          "💻 SF பாடப்பிரிவுகள் & HOD யார்?",
          "💼 வேலைவாய்ப்பு & அதிகபட்ச சம்பளம்",
          "⚠️ வருகை 75% கீழ் இருந்தால் என்ன ஆகும்?"
        ]
      };
    }

    if (/^(sf|சுயநிதி|சுயநிதிப் பிரிவு|self finance)$/i.test(query) ||
        /\b(sf பாடங்கள்|sf படிப்புகள்|சுயநிதி படிப்புகள்|சுயநிதி பாடங்கள்|sf courses)\b/i.test(query)) {
      return {
        answer: `🎓 **மதுரைக் கல்லூரி — சுயநிதிப் பிரிவு (Self-Financed - SF):**\n\n1983-ல் தொடங்கப்பட்ட இப்பிரிவு, நவீன தொழில்நுட்பம் & வேலைவாய்ப்புக்கு உகந்த படிப்புகளை வழங்குகிறது:\n\n🕒 **வகுப்பு நேரம்:** காலை **08:45 – 02:15 PM**\n📚 **முக்கியப் படிப்புகள்:**\n• **B.Sc. கணினி அறிவியல்** (60 இடங்கள்) — துறைத் தலைவர்: **Dr. M. பிரேம்குமார்**\n• **B.Com கணினிப் பயன்பாடுகள் (CA)** (60 இடங்கள்) — துறைத் தலைவர்: **Dr. G. சிவஞானம்**\n• **M.Sc. கணினி அறிவியல்** (30 இடங்கள்)\n• கணினி அறிவியல் & வணிகவியல் **Ph.D. ஆராய்ச்சி**\n\n🔬 **வசதிகள்:** AI & ரோபோடிக்ஸ் ஆய்வகம், DST-FIST ஆராய்ச்சி மையம், மதுரை காமராஜர் பல்கலைக்கழகத் தன்னாட்சிப் பட்டம்.`,
        category: "சுயநிதிப் பிரிவு (SF)",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🕒 SF நேரம் (காலை 8:45)",
          "💼 வேலைவாய்ப்பு நிறுவனங்கள்",
          "🩺 CIA தேர்வு தவறினால் Retest எழுதலாமா?"
        ]
      };
    }

    if (/\b(aided|எய்டர்|அரசு உதவி)\b.*(நேரம்|டைமிங்|மணி|time)/i.test(query) ||
        /^(aided நேரம்|எய்டட் நேரம்|அரசு உதவி பெறும் நேரம்)$/i.test(query) ||
        /^(நேரம்|கல்லூரி நேரம்|வகுப்பு நேரம்|டைமிங்)$/i.test(query)) {
      return {
        answer: `🕒 **மதுரைக் கல்லூரி தினசரி வகுப்பு நேரங்கள்:**\n\n• **அரசு உதவிபெறும் பிரிவு (Aided):** காலை **09:45 AM – 03:15 PM** (மதிய உணவு இடைவேளை: 12:40 – 01:20 PM)\n• **சுயநிதிப் பிரிவு (SF):** காலை **08:45 AM – 02:15 PM** (காலை இடைவேளை: 10:40 – 11:00 AM)\n\n6-நாள் சுழற்சி முறையில் (Day Order I–VI) திங்கள் முதல் சனி வரை வகுப்புகள் நடைபெறும்.`,
        category: "வகுப்பு நேரங்கள்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "📅 இன்றைய Day Order",
          "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள்",
          "⚠️ வருகை 75% கீழ் இருந்தால் என்ன ஆகும்?"
        ]
      };
    }

    if (/சிஐஏ|அகமதிப்பீடு|இன்டர்னல்|cia|internal/i.test(query)) {
      return {
        answer: `📝 **தொடர் அகமதிப்பீடு (CIA - 25 மதிப்பெண்கள் கணக்கீடு):**\n\n• **2 மத்திய மாதிரித் தேர்வுகளின் சராசரி:** 10 மதிப்பெண்கள்\n• **ஒப்படைப்பு (Assignment):** 5 மதிப்பெண்கள்\n• **வருகைப்பதிவு (Attendance):** 5 மதிப்பெண்கள் *(95%+: 5, 85–94%: 4, 75–84%: 3, 50–74%: 2)*\n• **கருத்தரங்கம் / வினாடி வினா / Mini-project:** 5 மதிப்பெண்கள்\n\n> **முக்கியம்:** பருவம் முடிந்த பிறகு CIA மதிப்பெண்ணை மாற்ற முடியாது; மருத்துவக் காரணத்தால் தேர்வு தவறினால் அதே பருவத்தில் Retest விண்ணப்பிக்கலாம்.`,
        category: "தேர்வு & மதிப்பெண்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🩺 CIA தேர்வு தவறினால் Retest எழுதலாமா?",
          "🎓 தேர்ச்சி குறைந்தபட்ச மதிப்பெண்கள்",
          "⚠️ வருகை 75% கீழ் இருந்தால்?"
        ]
      };
    }

    if (/தேர்ச்சி|பாஸ் மார்க்|பாசிங்|revaluation|supplementary|arrear|malpractice|copying|pass mark/i.test(query)) {
      return {
        answer: `🎓 **தேர்வு தேர்ச்சி, மறுமதிப்பீடு & துணைத் தேர்வு விதிகள்:**\n\n• **இளங்கலை (UG) தேர்ச்சி:** பருவத்தேர்வில் 75-க்கு குறைந்தபட்சம் **27** + மொத்தம் 100-க்கு **40**\n• **முதுகலை (PG) தேர்ச்சி:** பருவத்தேர்வில் 75-க்கு குறைந்தபட்சம் **34** + மொத்தம் 100-க்கு **50**\n• **மறுமதிப்பீடு (Revaluation):** ஆன்லைன் தேர்வுப் போர்டல் வழியாக விண்ணப்பிக்கலாம் (அதிக மதிப்பெண் வழங்கப்படும்).\n• **துணைத் தேர்வு (Supplementary):** இறுதியாண்டு மாணவர்கள் வேலைவாய்ப்பு/மேற்படிப்பு ஆண்டு வீணாகாமல் உடனடியாக எழுதலாம்.\n• **தேர்வு ஒழுங்கு:** தேர்வில் முறைகேடு செய்தால் நடப்புப் பருவத்தின் அனைத்துத் தேர்வுகளும் ரத்து செய்யப்படும் (துணைத் தேர்வு கட்டுப்பாட்டாளர்: Dr. S. கருப்புசாமி | coe@maduracollege.edu.in).`,
        category: "தேர்வுகள் (COE)",
        isDirectMatch: true,
        suggestedFollowUps: [
          "📝 CIA 25 மதிப்பெண்கள் கணக்கீடு",
          "🩺 CIA தேர்வு தவறினால் Retest எழுதலாமா?",
          "💼 வேலைவாய்ப்பு விவரங்கள்"
        ]
      };
    }

    if (/கட்டணம்|fees|fee|due date|roll removal|அபராதம்/i.test(query)) {
      return {
        answer: `💰 **கல்லூரி கட்டணம் & காலக்கெடு விவரம்:**\n\n• **கட்டணம் செலுத்தும் முறை:** Students' Portal / Examination Portal மூலம் **ஆன்லைன்** வழியாக மட்டுமே செலுத்த வேண்டும்.\n• **Aided UG கல்விக்கட்டணம்:** தமிழக அரசால் விலக்கு அளிக்கப்பட்டுள்ளது (அறிவியல்/சிறப்புக் கட்டணங்கள் மட்டும் உண்டு).\n• **Aided PG கல்விக்கட்டணம்:** ஆண்டுக்கு ₹750 (ஒரு பருவத்திற்கு ₹375).\n• **எச்சரிக்கை:** காலக்கெடுவுக்குள் அபராதத்துடன் கட்டணம் செலுத்தத் தவறினால் மாணவர் பெயர் வருகைப் பதிவேட்டில் இருந்து நீக்கப்படும் (Roll Removal).`,
        category: "கட்டணம்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🎓 கல்வி உதவித்தொகை (Scholarships)",
          "🚌 Bonafide / TC / பஸ் பாஸ்",
          "👨‍🎓 முதல்வர் அலுவலகம்"
        ]
      };
    }

    if (/நூலகம்|library|harvey|வரலாறு|1889|history/i.test(query)) {
      return {
        answer: `🏛️ **மதுரைக் கல்லூரி வரலாறு (1889) & ஹார்வி நூலகம்:**\n\n• **பாரம்பரியம்:** 1856-ல் ஜில்லா பள்ளியாகத் தொடங்கி, 1889-ல் மதுரைக் கல்லூரி உருவானது. 1937-ல் 43 ஏக்கர் வித்யா நகர் வளாகத்திற்கு மாற்றப்பட்டு, 1978-ல் UGC **தன்னாட்சித் தகுதி** பெற்றது.\n• **ஹார்வி மைய நூலகம் (Dr. S. Radhakrishnan Library):** 1,10,000+ நூல்கள், 6,000+ N-LIST மின்-இதழ்கள் & 1,99,500+ மின்-நூல்கள்.\n• **நூலக நேரம்:** காலை 08:30/09:30 முதல் மாலை 05:30 வரை *(நூலகர்: **Dr. C. ஹேமா** | library@maduracollege.edu.in)*.`,
        category: "வரலாறு & நூலகம்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள்",
          "👥 பழைய மாணவர்கள் (Alumni)",
          "🕒 SF & Aided நேரங்கள்"
        ]
      };
    }

    // Smart Analytical Fallback in Tamil (NEVER says don't know / never mentions handbook)
    return {
      answer: `நீங்கள் கேட்ட **"${raw}"** குறித்து மதுரைக் கல்லூரியில் சரியான வழிகாட்டுதல் பெற கீழே உள்ள முக்கியத் தகவல்களைப் பயன்படுத்தலாம்:\n\n• **நேரடி உதவி & வழிகாட்டுதல்:** ஒவ்வொரு 20 மாணவர்களுக்கும் ஒரு **Faculty Mentor (1:20)** உள்ளார். மேலும் உங்கள் துறைத் தலைவர் (HOD) அல்லது **மாணவர் ஆலோசனை மைய ஒருங்கிணைப்பாளர்கள்** (**Dr. C. ஹேமா, Dr. C. தங்கபாண்டி, Dr. P. கண்ணன், Dr. K. கதிர்வேல்பாண்டியன்**) உங்களுக்கு நேரடியாக உதவுவார்கள்.\n• **நிர்வாகம் & முதல்வர் அலுவலகம்:** முதல்வர் **${LEADERSHIP.principal.name}** (${COLLEGE_INFO.principalEmail} | ${COLLEGE_INFO.phone})\n• **தேர்வு & ஹால் டிக்கெட் பிரிவு:** COE அலுவலகம் (${COLLEGE_INFO.coeEmail}) & துணை COE **Dr. S. கருப்புசாமி**\n• **பொதுத் தொடர்பு:** ${COLLEGE_INFO.email} | ${COLLEGE_INFO.location}\n\nகீழே உள்ள தலைப்புகளில் ஒன்றைத் தேர்ந்தெடுத்து இன்னும் விரிவாகத் தெரிந்துகொள்ளுங்கள்:`,
      category: "வளாக வழிகாட்டுதல்",
      isDirectMatch: true,
      suggestedFollowUps: [
        "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள் யார்?",
        "👩‍🏫 துறைத் தலைவர்கள் (HODs) பட்டியல்",
        "🩺 CIA தேர்வு தவறினால் Retest எழுதலாமா?",
        "🚌 Bonafide / TC / பஸ் பாஸ் பெறுவது எப்படி?"
      ]
    };
  }

  // ==========================================
  // ENGLISH HANDLER
  // ==========================================

  if (/^(hi|hello|hey|hai|helo|vanakkam|namaste|good\s*(morning|afternoon|evening)|yo|hola|greetings)\b/i.test(query)) {
    const greetings = [
      `Hello! 👋 Welcome to The Madura College Campus Advisor. Ask me real student questions—like who our Principal (**${LEADERSHIP.principal.name}**) and coordinators are, what to do if you miss an internal test, how condonation works, or SF timings. You can also chat in **தமிழ்** anytime!`,
      `Hi there! 😊 Glad you're here! Need to know which HOD or club officer to meet, how to apply for a Retest or TNSTC Bus Pass, or what packages our recruiters offer? Ask naturally in English or தமிழ்!`
    ];
    return {
      answer: greetings[Math.floor(Math.random() * greetings.length)],
      category: "Greeting",
      suggestedFollowUps: [
        "👨‍🎓 Who is our Principal & Coordinators?",
        "🩺 Absent for internal test — can I write retest?",
        "⚠️ Attendance below 75% — what happens?",
        "தமிழ் (Tamil Conversation)"
      ]
    };
  }

  if (/^how are you|how('s| is) it going|how are you doing/i.test(query)) {
    return {
      answer: "I'm doing great, thanks for asking! 😊 Always ready to help Madura College students navigate academics, faculty contacts, exams, and campus facilities. What's on your mind today?",
      category: "Conversation",
      suggestedFollowUps: [
        "👨‍🎓 Who is our Principal & Coordinators?",
        "🩺 Absent for internal test — can I write retest?",
        "💼 Top Recruiters & Highest Package"
      ]
    };
  }

  if (/who are you|what is your name|what can you do|what are you/i.test(query)) {
    return {
      answer: `I am **The Madura College Campus Advisor**! 🎓\n\nI answer real campus questions naturally in both **English and தமிழ் (Tamil)**—just like chatting with a senior mentor on campus:\n• **Leadership & People:** Principal **${LEADERSHIP.principal.name}**, Management Board, Department HODs, NCC/NSS/YRC Officers & Cell Coordinators\n• **Student Situations:** Missed CIA Retest steps, 65–74% Condonation Fine, Leave/OD 3-day rule, Fee Roll Removal\n• **Certificates & Aid:** Bonafide, TC, TNSTC Bus Pass, Scholarships & TVS Hostel\n• **Academics & Streams:** Self-Financed (SF: 8:45 AM–2:15 PM) vs Aided (9:45 AM–3:15 PM), Passing marks, Revaluation & Placements`,
      category: "About Campus Advisor",
      suggestedFollowUps: [
        "👨‍🎓 Who is our Principal & Coordinators?",
        "👩‍🏫 List all Department HODs",
        "🩺 Absent for internal test — can I write retest?",
        "தமிழ் (Switch to Tamil)"
      ]
    };
  }

  if (/^(thanks|thank you|thx|tq|appreciate it|super|great|awesome|cool)\b/i.test(query)) {
    return {
      answer: "You're most welcome! 😊 Wishing you an awesome semester ahead at The Madura College. Ping me anytime you need help with faculty contacts, exams, or campus procedures!",
      category: "Polite",
      suggestedFollowUps: [
        "📅 Today's Day Order & Circulars",
        "👨‍🎓 Principal & Coordinators",
        "💼 Top Placement Recruiters"
      ]
    };
  }

  if (/^(ok|okay|k|alright|fine|got it|understood)\b/i.test(query)) {
    return {
      answer: "Sounds good! 👍 Feel free to ask if you need help with department HODs, exam procedures, scholarships, or SF schedules.",
      category: "Polite",
      suggestedFollowUps: [
        "👨‍🎓 Who is our Principal & Coordinators?",
        "🚌 How to get Bonafide or Bus Pass?",
        "💼 Top Recruiters & Packages"
      ]
    };
  }

  if (/^(bye|goodbye|see you|tata|cya)\b/i.test(query)) {
    return {
      answer: "Goodbye! 👋 Have a great day on campus at Vidya Nagar!",
      category: "Farewell"
    };
  }

  // SF Timings
  const isSfTimeQuery = (
    /\b(sf|self\s*finance|self\s*financed|self\s*financing|s\.f\.?)\b/i.test(query) &&
    /\b(time|timing|timings|hour|hours|schedule|routine|period|bell|class hours|when does)\b/i.test(query)
  ) || /^(time for self finance|time for self-finance|time for sf|sf time|sf timing|sf timings|self finance time|self finance timing|self finance timings|sf hours|self finance hours)$/i.test(query);

  if (isSfTimeQuery) {
    return {
      answer: `🕒 **Self-Financed (SF) Stream Daily Timings**\n\nThe Self-Financed (SF) stream runs on the morning shift across our 6-Day Order cycle:\n\n• **Overall Class Hours:** **08:45 AM – 02:15 PM** (5 periods + 20-min break)\n• **Period 1:** 08:45 AM – 09:45 AM\n• **Period 2:** 09:45 AM – 10:40 AM\n• **Morning Break:** 10:40 AM – 11:00 AM\n• **Period 3:** 11:00 AM – 12:00 PM\n• **Period 4:** 12:00 PM – 01:05 PM\n• **Period 5:** 01:15 PM – 02:15 PM\n\n*(By comparison, Regular Aided classes run **09:45 AM – 03:15 PM** with lunch from 12:40 PM to 01:20 PM).*`,
      sourceTopic: "Self-Financed (SF) Stream Class Timings",
      category: "Self-Financed (SF) Stream",
      isDirectMatch: true,
      suggestedFollowUps: [
        "💻 Tell me about B.Sc. Computer Science & B.Com CA",
        "👩‍🏫 Who is the Computer Science HOD?",
        "💼 Top Recruiters & Highest Package"
      ]
    };
  }

  // General SF
  const isSfGeneralQuery = (
    /^(sf|s\.f\.?)$/i.test(query) ||
    /^(self finance|self-finance|self financing|self-financing|self financed)$/i.test(query) ||
    /\b(sf stream|sf courses|sf course|sf department|sf programmes|self finance courses|what is sf)\b/i.test(query)
  );

  if (isSfGeneralQuery) {
    return {
      answer: `🎓 **The Madura College — Self-Financed (SF) Stream (Estd. 1983)**\n\n• **Morning Shift Timings:** **08:45 AM – 02:15 PM**\n• **UG Courses:** **B.Sc. Computer Science** (60 seats, HOD: **Dr. M. Premkumar**) & **B.Com (Computer Applications)** (60 seats, HOD: **Dr. G. Sivagnanam**)\n• **PG & Research:** **M.Sc. Computer Science** (30 seats) + Ph.D. in CS & Commerce\n• **Campus Labs & Placement:** AI & Robotics Lab, DST-FIST Centre, Harvey Digital Library & drives with Zoho, TCS, Infosys, Wipro, and CTS.\n• **Degree:** Autonomous CBCS curriculum with degrees conferred by **Madurai Kamaraj University (MKU)**.`,
      sourceTopic: "Self-Financed (SF) Stream",
      category: "Self-Financed (SF) Stream",
      isDirectMatch: true,
      suggestedFollowUps: [
        "🕒 SF Timings (8:45 AM)",
        "💼 Top Recruiters & Highest Package",
        "🩺 Absent for internal test — can I write retest?"
      ]
    };
  }

  // Aided / General Timings
  if (/^(time|timing|timings|hours|class hours|college hours|college timing|college timings|daily timing|schedule|aided time|aided timing|regular time)$/i.test(query) ||
      (/\b(aided|regular)\b/i.test(query) && /\b(time|timing|timings|hour|schedule)\b/i.test(query))) {
    return {
      answer: `🕒 **Daily Campus Class Timings (6-Day Order Cycle):**\n\n1. **Self-Financed (SF) Stream (Morning Shift):** **08:45 AM – 02:15 PM** *(Interval: 10:40 – 11:00 AM)*\n2. **Regular (Aided) Stream (Day Shift):** **09:45 AM – 03:15 PM** *(Lunch: 12:40 – 01:20 PM)*\n   • Hour I: 09:45–10:40 | Hour II: 10:45–11:40 | Hour III: 11:45–12:40\n   • Hour IV: 01:20–02:15 | Hour V: 02:15–03:15`,
      category: "Schedule & Routine",
      isDirectMatch: true,
      suggestedFollowUps: [
        "📅 What is today's Day Order?",
        "🕒 SF Timings (8:45 AM)",
        "⚠️ What happens if attendance is below 75%?"
      ]
    };
  }

  // Notable Alumni
  if (/\b(alumni|rajam|vaidyanatha|jana krishnamurthi|sudalaimuthu|old boys)\b/i.test(query)) {
    return {
      answer: `🏅 **The Madura College Alumni Association (Reg. 2/1945) & Distinguished Alumni:**\n\n• **Sri T. S. Rajam (1901–1982, Class of 1920):** Industrialist & TVS Group Leader; MCB Treasurer; funded the college stadium.\n• **A. Vaidyanatha Iyer (1890–1955):** Freedom Fighter & Leader of the Historic Madurai Temple Entry Movement (1939).\n• **Shri Jana Krishnamurthi (Class of 1948):** Former Union Minister of Law & Justice, Govt. of India.\n• **Dr. V. Sudalaimuthu:** Former Vice-Chancellor of Alagappa University.\n\nAlumni also fund merit-cum-means scholarships for current students through the Alumni Endowments!`,
      category: "Alumni & Heritage",
      isDirectMatch: true,
      suggestedFollowUps: [
        "🎓 Alumni Scholarships & Hostel",
        "🏛️ Board of Management",
        "👨‍🎓 Who is our Principal?"
      ]
    };
  }

  // Fee & Roll Removal
  if (/\b(fee|fees|tuition|late fee|roll removal|due date|fine|defaulter|payment)\b/i.test(query)) {
    return {
      answer: `💰 **Fee Payment Rules & Deadlines:**\n\n• **Online Payment Only:** Pay college & exam fees via the **Students’ Portal / Examination Portal**.\n• **Aided UG Tuition:** Exempted by Govt. of Tamil Nadu (nominal special/science fees apply). **Aided PG Tuition:** ₹750/year (₹375/semester).\n• **Late Payment & Roll Removal:** If fees aren't cleared by the due date with fine (typically late July in Odd Sem), the student's name is liable for **Roll Removal** from class registers.\n\nNeed financial help? Ask about **Scholarships & Alumni Endowments**!`,
      category: "Fees & Deadlines",
      isDirectMatch: true,
      suggestedFollowUps: [
        "🎓 Available Scholarships & Endowments",
        "🚌 How to get Bonafide or Bus Pass?",
        "👨‍🎓 Principal & Office Contact"
      ]
    };
  }

  // Match other topics cleanly (without mentioning "handbook")
  let bestTopic: HandbookTopic | null = null;
  let highestScore = 0;

  for (const topic of HANDBOOK_TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (query.includes(kw)) score += 4;
    }
    const titleWords = topic.title.toLowerCase().split(/\s+/);
    for (const tw of titleWords) {
      if (tw.length > 3 && query.includes(tw)) score += 3;
    }
    for (const detail of topic.details) {
      if (detail.toLowerCase().includes(query)) score += 5;
    }
    if (score > highestScore) {
      highestScore = score;
      bestTopic = topic;
    }
  }

  if (bestTopic && highestScore >= 3) {
    let answerText = `**${bestTopic.title}**\n\n${bestTopic.summary}\n\n`;
    answerText += bestTopic.details
      .map(d => (d.startsWith('•') || d.startsWith('1.') || d.startsWith('2.') ? d : `• ${d}`))
      .join('\n');

    if (bestTopic.officialRules && bestTopic.officialRules.length > 0) {
      answerText += `\n\n**Note:** ` + bestTopic.officialRules.join(' ');
    }
    if (bestTopic.contactOrLocation) {
      answerText += `\n\n📍 ${bestTopic.contactOrLocation}`;
    }

    return {
      answer: answerText,
      sourceTopic: bestTopic.title,
      category: bestTopic.category,
      isDirectMatch: true,
      suggestedFollowUps: bestTopic.relatedQuestions.slice(0, 3)
    };
  }

  // Smart Analytical Fallback in English (NEVER says "I don't know" and NEVER mentions "handbook"!)
  return {
    answer: `Let me analyze **"${raw}"** and connect you with the exact right person and resource at The Madura College! 😊\n\n• **Faculty Mentor & Department Help:** Every student has a dedicated **1:20 Faculty Mentor** for personal and academic issues. You can also reach out directly to your **Department HOD** (e.g., **Dr. M. Premkumar** for CS, **Dr. S. Sivaramakrishnan** for Physics, **Dr. G. Sivagnanam** for Commerce).\n• **Principal & Administration:** Principal **${LEADERSHIP.principal.name}** (${COLLEGE_INFO.principalEmail} | ${COLLEGE_INFO.phone})\n• **Welfare, Safety & Counselling:** **Dr. C. Hema** (ICC & Counselling Coordinator), **Dr. P.S. Hari Krishnan** (Anti-Ragging Convenor: 1800-180-5522)\n• **Exams, Results & Certificates:** COE Desk (${COLLEGE_INFO.coeEmail}) & Deputy COE **Dr. S. Karuppusamy**\n• **General Inquiries:** ${COLLEGE_INFO.email} • ${COLLEGE_INFO.location}\n\nTry tapping one of these common student questions below for an instant deep-dive:`,
    category: "Campus Guidance",
    isDirectMatch: true,
    suggestedFollowUps: [
      "👨‍🎓 Who is our Principal & Coordinators?",
      "👩‍🏫 Who are the Department HODs?",
      "🩺 Absent for internal test — can I write retest?",
      "💼 Top Recruiters & Highest Package"
    ]
  };
}
