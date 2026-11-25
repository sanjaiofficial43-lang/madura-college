import { HANDBOOK_TOPICS, HandbookTopic, COLLEGE_HANDBOOK_INFO } from '../data/handbookData';

export type Language = 'en' | 'ta';

export interface BotResponse {
  answer: string;
  sourceTopic?: string;
  category?: string;
  isDirectMatch?: boolean;
  suggestedFollowUps?: string[];
  switchedLanguage?: Language;
}

// Helper to check if text contains Tamil characters
export function containsTamil(text: string): boolean {
  return /[\u0B80-\u0BFF]/.test(text);
}

export function answerCollegeQuery(userQuery: string, currentLang: Language = 'en'): BotResponse {
  const raw = userQuery.trim();
  const query = raw.toLowerCase();

  // Detect explicit language switch requests
  if (/^(தமிழ்|tamil|switch to tamil|change to tamil|tamil medium|tamizh)$/i.test(query) || query === 'தமிழ்') {
    return {
      answer: "வணக்கம்! 🙏 இனி நமது உரையாடல் **தமிழில்** தொடரும். \n\nமதுரைக் கல்லூரி பற்றி நீங்கள் என்ன தெரிந்துகொள்ள விரும்புகிறீர்கள்?\n• **சுயநிதி (SF) நேரம்** (காலை 08:45 – 02:15)\n• **அரசு உதவிபெறும் (Aided) நேரம்** (காலை 09:45 – 03:15)\n• **SF பாடப்பிரிவுகள் & சேர்க்கை**\n• **75% வருகைப்பதிவு விதி**\n• **CIA அகமதிப்பீட்டு மதிப்பெண்கள்**\n\nஎன்னிடம் தமிழில் கேளுங்கள், மகிழ்ச்சியுடன் பதிலளிக்கிறேன்!",
      category: "மொழி மாற்றம் (Language)",
      switchedLanguage: 'ta',
      suggestedFollowUps: [
        "🕒 SF நேரம் (காலை 8:45)",
        "🕒 Aided நேரம் (காலை 9:45)",
        "💻 SF பாடப்பிரிவுகள்",
        "📊 75% வருகைப்பதிவு விதி"
      ]
    };
  }

  if (/^(english|ஆங்கிலம்|switch to english|change to english|eng)$/i.test(query)) {
    return {
      answer: "Hello! 🙏 Switched to **English** mode.\n\nHow can I help you today? You can ask about:\n• **Self-Financed (SF) Timings** (08:45 AM – 02:15 PM)\n• **Regular Aided Timings** (09:45 AM – 03:15 PM)\n• **SF Courses & Degrees**\n• **75% Attendance & Condonation Rules**\n• **CIA Internal Marks (25 marks)**",
      category: "Language Switched",
      switchedLanguage: 'en',
      suggestedFollowUps: [
        "🕒 SF Timings (8:45 AM)",
        "🕒 Aided Timings (9:45 AM)",
        "💻 SF Courses Offered",
        "📊 75% Attendance Rule"
      ]
    };
  }

  // Auto-detect language from query if it has Tamil characters
  const isTamil = currentLang === 'ta' || containsTamil(raw) || 
    /\b(vanakkam|eppadi|irukinga|enna|eppo|evalo|solunga|neram|padipu|kattanam|thamil|tamil)\b/i.test(query);

  const effectiveLang: Language = isTamil ? 'ta' : 'en';

  if (!query) {
    if (effectiveLang === 'ta') {
      return {
        answer: "வணக்கம்! நான் மதுரைக் கல்லூரி மாணவர் வழிகாட்டி (Campus Advisor). உங்களுக்கு எவ்வாறு உதவ முடியும்? கல்லூரி நேரங்கள், சுயநிதிப் பிரிவுகள், வருகைப்பதிவு விதிகள் குறித்து கேளுங்கள்!",
        suggestedFollowUps: [
          "🕒 SF நேரம் (காலை 8:45)",
          "🕒 Aided நேரம் (காலை 9:45)",
          "💻 SF பாடப்பிரிவுகள்",
          "📊 75% வருகைப்பதிவு விதி"
        ]
      };
    }
    return {
      answer: "Hello! How can I help you today? Feel free to ask about Self-Finance (SF) or Aided timings, courses, attendance, exams, and more!",
      suggestedFollowUps: [
        "🕒 SF Timings (8:45 AM)",
        "🕒 Aided Timings (9:45 AM)",
        "💻 SF Courses & Degrees",
        "📊 75% Attendance Rule"
      ]
    };
  }

  // ==========================================
  // TAMIL HANDLER
  // ==========================================
  if (effectiveLang === 'ta') {
    // 1. Greetings in Tamil
    if (/^(வணக்கம்|ஹாய்|ஹலோ|வணக்கங்க|காலை வணக்கம்|மாலை வணக்கம்|vanakkam|hi|hello|hey)\b/i.test(query)) {
      return {
        answer: "வணக்கம்! 🙏 மதுரைக் கல்லூரி வளாக வழிகாட்டிக்கு (Campus Advisor) நல்வரவு!\n\nஎங்கள் கல்லூரியில் தமிழ் வழியில் பயின்று வரும் மாணவர்களுக்கும் எளிதாக புரியும் வகையில் நான் தமிழில் பதிலளிக்கத் தயாராக உள்ளேன். நீங்கள் என்ன தெரிந்துகொள்ள விரும்புகிறீர்கள்?\n\n• **சுயநிதி (SF) தினசரி வகுப்பு நேரம்** (காலை 08:45 – 02:15)\n• **அரசு உதவிபெறும் (Aided) வகுப்பு நேரம்** (காலை 09:45 – 03:15)\n• **SF கணினி அறிவியல் & வணிகவியல் பாடப்பிரிவுகள்**\n• **கட்டாய 75% வருகைப்பதிவு விதிமுறைகள்**\n• **CIA அகமதிப்பீட்டு மதிப்பெண்கள் கணக்கீடு (25 மதிப்பெண்)**\n• **பருவத் தேர்வு தேர்ச்சி மதிப்பெண்கள் (UG: 40, PG: 50)**",
        category: "வணக்கம் (Greeting)",
        switchedLanguage: 'ta',
        suggestedFollowUps: [
          "🕒 SF நேரம் (காலை 8:45)",
          "🕒 Aided நேரம் (காலை 9:45)",
          "💻 SF பாடப்பிரிவுகள்",
          "📊 75% வருகைப்பதிவு விதி"
        ]
      };
    }

    // 2. Chit chat in Tamil
    if (/எப்படி இருக்கீங்க|எப்படி இருக்கிறீர்கள்|நலமா|eppadi irukinga/i.test(query)) {
      return {
        answer: "நான் நலமாக உள்ளேன், கேட்டதற்கு மிக்க நன்றி! 😊 உங்களுக்கு மதுரைக் கல்லூரி வகுப்புகள், தேர்வுகள் அல்லது விதிகள் பற்றி உதவத் தயாராக இருக்கிறேன். இன்று உங்களுக்கு என்ன தகவல் வேண்டும்?",
        category: "உரையாடல் (Chat)",
        suggestedFollowUps: [
          "🕒 கல்லூரி நேரங்கள்",
          "💻 SF பாடங்கள்",
          "📝 CIA மதிப்பெண்கள்"
        ]
      };
    }

    if (/யார் நீ|நீ யார்|என்ன செய்ய முடியும்|who are you/i.test(query)) {
      return {
        answer: "நான் **மதுரைக் கல்லூரி மாணவர் வழிகாட்டி (Campus Advisor)**! 🎓\n\nகல்லூரி மாணவர் கையேடு (Student Handbook), தேர்வு விதிமுறைகள் மற்றும் துறைகள் பற்றிய முழுமையான தகவல்களை நான் தமிழில் வழங்குகிறேன். நீங்கள் என்னிடம் சாதாரணமாக பேசலாம். நீங்கள் கேட்கக்கூடியவை:\n• **சுயநிதி (SF) மற்றும் Aided வகுப்பு நேரங்கள்**\n• **இளங்கலை & முதுகலை பாடப்பிரிவுகள்**\n• **75% வருகைப்பதிவு மற்றும் அபராத விதிகள்**\n• **CIA அகமதிப்பீட்டு 25 மதிப்பெண்கள்**\n• **ஹார்வி மைய நூலக நேரம் & வசதிகள்**\n• **கல்லூரி கட்டணம் செலுத்தும் முறைகள்**",
        category: "அறிமுகம் (Info)",
        suggestedFollowUps: [
          "🕒 SF நேரம்",
          "💻 SF படிப்புகள்",
          "📊 வருகைப்பதிவு விதி"
        ]
      };
    }

    if (/நன்றி|மிக்க நன்றி|ரொம்ப நன்றி|thanks|thank you|tq/i.test(query)) {
      return {
        answer: "மகிழ்ச்சி! 😊 உங்களுக்கு உதவ முடிந்ததில் மிக்க மகிழ்ச்சி. கல்லூரி தொடர்பான வேறு ஏதேனும் சந்தேகம் இருந்தால் தயங்காமல் கேளுங்கள். நல்ல நாளாக அமைய வாழ்த்துகள்!",
        category: "நன்றி (Thanks)",
        suggestedFollowUps: [
          "🕒 SF நேரம்",
          "🕒 Aided நேரம்",
          "📍 தொடர்புக்கு"
        ]
      };
    }

    // 3. Self-Finance (SF) Timings in Tamil
    if (/\b(sf|சுயநிதி)\b.*(நேரம்|டைமிங்|மணி|கால|time|timing|schedule)/i.test(query) ||
        /\b(நேரம்|டைமிங்|மணி)\b.*(sf|சுயநிதி)/i.test(query) ||
        /^(sf நேரம்|சுயநிதி நேரம்|sf timing|time for self finance|time for sf)$/i.test(query)) {
      return {
        answer: `🕒 **சுயநிதிப் பிரிவு (Self-Financed - SF) தினசரி கல்லூரி நேரங்கள்:**\n\nமதுரைக் கல்லூரி 6-நாள் சுழற்சி முறையை (Day Order System) பின்பற்றுகிறது. சுயநிதிப் பிரிவு மாணவர்களுக்கான வகுப்பு நேரங்கள்:\n\n• **மொத்த கல்லூரி நேரம்:** காலை **08:45 மணி முதல் மதியம் 02:15 மணி வரை** (காலை ஷிப்ட்)\n• **வகுப்பு அமைப்பு:** 5 ஒரு மணி நேர வகுப்புகள் + 20 நிமிட காலை இடைவேளை\n\n**மணிநேர வாரியான அட்டவணை:**\n• **1-ஆம் வகுப்பு:** காலை 08:45 – 09:45\n• **2-ஆம் வகுப்பு:** காலை 09:45 – 10:40\n• **காலை இடைவேளை:** காலை 10:40 – 11:00 (20 நிமிடங்கள்)\n• **3-ஆம் வகுப்பு:** காலை 11:00 – மதியம் 12:00\n• **4-ஆம் வகுப்பு:** மதியம் 12:00 – 01:05\n• **5-ஆம் வகுப்பு:** மதியம் 01:15 – 02:15\n\n*(குறிப்பு: இதற்கு மாறாக, அரசு உதவிபெறும் Aided பிரிவு மாணவர்களுக்கு வகுப்புகள் பகல் ஷிப்ட்டில் காலை **09:45 முதல் மதியம் 03:15 வரை** நடைபெறும். மதிய உணவு இடைவேளை 12:40 முதல் 01:20 வரை).*`,
        sourceTopic: "சுயநிதிப் பிரிவு வகுப்பு நேரங்கள்",
        category: "சுயநிதிப் பிரிவு (SF)",
        isDirectMatch: true,
        suggestedFollowUps: [
          "💻 SF பாடப்பிரிவுகள்",
          "🕒 Aided வகுப்பு நேரம்",
          "📊 75% வருகைப்பதிவு விதி",
          "📋 SF சேர்க்கை விவரங்கள்"
        ]
      };
    }

    // 4. Self-Finance (SF) General in Tamil
    if (/^(sf|சுயநிதி|சுயநிதிப் பிரிவு|self finance)$/i.test(query) ||
        /\b(sf பாடங்கள்|sf படிப்புகள்|சுயநிதி படிப்புகள்|சுயநிதி பாடங்கள்|sf courses)\b/i.test(query)) {
      return {
        answer: `🎓 **மதுரைக் கல்லூரி — சுயநிதிப் பிரிவு (Self-Financed - SF) முழு விவரங்கள்:**\n\n1983-ஆம் ஆண்டு தொடங்கப்பட்ட சுயநிதிப் பிரிவு, தொழில் நுட்பம் மற்றும் வேலைவாய்ப்புக்கு முன்னுரிமை தரும் சிறந்த இளங்கலை, முதுகலை மற்றும் ஆராய்ச்சி பட்டப்படிப்புகளை வழங்கி வருகிறது.\n\n🕒 **வகுப்பு நேரம்:**\n• காலை **08:45 மணி முதல் மதியம் 02:15 மணி வரை** (காலை ஷிப்ட்)\n\n📚 **வழங்கப்படும் முக்கிய பட்டப்படிப்புகள்:**\n• **B.Sc. கணினி அறிவியல் (Computer Science)** (பாடம் குறியீடு: UG-CSC-01 | 60 இடங்கள்)\n• **B.Com கணினிப் பயன்பாடுகள் (Computer Applications)** (பாடம் குறியீடு: UG-COM-02 | 60 இடங்கள்)\n• **M.Sc. கணினி அறிவியல் (Computer Science)** (பாடம் குறியீடு: PG-CSC-01 | 30 இடங்கள்)\n• கணினி அறிவியல் & வணிகவியலில் **Ph.D. ஆராய்ச்சிப் படிப்புகள்**\n\n🔬 **ஆய்வகங்கள் & வசதிகள்:**\n• நவீன **செயற்கை நுண்ணறிவு (AI) & ரோபோடிக்ஸ் ஆய்வகம்**\n• அதிவேக இணைய இணைப்பு கொண்ட கணினி ஆய்வகங்கள்\n• DST-FIST அறிவியல் ஆய்வகம் மற்றும் ஹார்வி மைய நூலக பயன்பாடு\n• TVS, TCS, Zoho, Infosys, Wipro போன்ற முன்னணி நிறுவனங்களில் வேலைவாய்ப்பு\n\n📋 **விதிமுறைகள் & பட்டம்:**\n• UGC தன்னாட்சி (Autonomous) முறை மற்றும் CBCS பாடத்திட்டம்\n• கட்டாய **75% வருகைப்பதிவு (Attendance)** அவசியம்\n• அனைத்துப் பட்டங்களும் அதிகாரப்பூர்வமாக **மதுரை காமராஜர் பல்கலைக்கழகத்தால் (MKU)** வழங்கப்படும்.`,
        sourceTopic: "சுயநிதிப் பிரிவு கண்ணோட்டம்",
        category: "சுயநிதிப் பிரிவு (SF)",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🕒 SF நேரம் (காலை 8:45)",
          "🕒 Aided நேரம் (காலை 9:45)",
          "💼 வேலைவாய்ப்பு நிறுவனங்கள்",
          "📊 வருகைப்பதிவு விதிகள்"
        ]
      };
    }

    // 5. Aided Timings in Tamil
    if (/\b(aided|எய்டர்|அரசு உதவி)\b.*(நேரம்|டைமிங்|மணி|time)/i.test(query) ||
        /^(aided நேரம்|எய்டட் நேரம்|அரசு உதவி பெறும் நேரம்)$/i.test(query)) {
      return {
        answer: `🕒 **அரசு உதவிபெறும் பிரிவு (Regular Aided Stream) கல்லூரி நேரங்கள்:**\n\nஅரசு உதவிபெறும் பிரிவில் படிக்கும் மாணவர்களுக்கான தினசரி வகுப்பு நேரங்கள்:\n\n• **மொத்த கல்லூரி நேரம்:** காலை **09:45 மணி முதல் மதியம் 03:15 மணி வரை** (பகல் ஷிப்ட்)\n• **வகுப்பு அமைப்பு:** 5 ஒரு மணி நேர வகுப்புகள் + 40 நிமிட மதிய உணவு இடைவேளை\n\n**மணிநேர அட்டவணை:**\n• **1-ஆம் வகுப்பு:** காலை 09:45 – 10:40\n• **2-ஆம் வகுப்பு:** காலை 10:45 – 11:40\n• **3-ஆம் வகுப்பு:** காலை 11:45 – மதியம் 12:40\n• **மதிய உணவு இடைவேளை:** மதியம் 12:40 – 01:20 (40 நிமிடங்கள்)\n• **4-ஆம் வகுப்பு:** மதியம் 01:20 – 02:15\n• **5-ஆம் வகுப்பு:** மதியம் 02:15 – 03:15\n\n*(குறிப்பு: சுயநிதி SF பிரிவு மாணவர்களுக்கு காலை 08:45 முதல் மதியம் 02:15 வரை வகுப்புகள் நடைபெறும்).*`,
        sourceTopic: "அரசு உதவிபெறும் பிரிவு நேரங்கள்",
        category: "அரசு உதவிபெறும் பிரிவு",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🕒 SF நேரம் (காலை 8:45)",
          "📊 75% வருகைப்பதிவு விதி",
          "📝 CIA மதிப்பெண்கள்",
          "💰 கல்விக் கட்டணம்"
        ]
      };
    }

    // 6. General College Timings in Tamil
    if (/^(நேரம்|கல்லூரி நேரம்|வகுப்பு நேரம்|டைமிங்|டைம்|college timings|timings)$/i.test(query) ||
        /\b(கல்லூரி நேரம்|வகுப்பு நேரம்)\b/i.test(query)) {
      return {
        answer: `🕒 **மதுரைக் கல்லூரி — தினசரி வேலை நேரங்கள்:**\n\nநமது கல்லூரி 6-நாள் சுழற்சி முறையில் (Day Order 1 to 6) இரண்டு ஷிப்ட்டுகளாக இயங்குகிறது:\n\n1. **சுயநிதிப் பிரிவு (Self-Financed - SF):**\n   • **காலை 08:45 மணி முதல் மதியம் 02:15 மணி வரை**\n   • 5 ஒரு மணி நேர வகுப்புகள் + 20 நிமிட காலை இடைவேளை (10:40 – 11:00)\n\n2. **அரசு உதவிபெறும் பிரிவு (Regular Aided):**\n   • **காலை 09:45 மணி முதல் மதியம் 03:15 மணி வரை**\n   • 5 ஒரு மணி நேர வகுப்புகள் + 40 நிமிட மதிய உணவு இடைவேளை (12:40 – 01:20)\n\n*(மாணவர்கள் தொடக்க மணி அடிப்பதற்கு முன்பாகவே வகுப்பறையில் இருக்க வேண்டும்).*`,
        category: "கல்லூரி நேரங்கள்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🕒 SF நேர அட்டவணை",
          "🕒 Aided நேர அட்டவணை",
          "💻 SF பாடப்பிரிவுகள்",
          "📊 வருகைப்பதிவு விதிகள்"
        ]
      };
    }

    // 7. Attendance in Tamil
    if (/வருகை|அட்டெண்டன்ஸ்|75|attendance|condonation/i.test(query)) {
      return {
        answer: `📊 **வருகைப்பதிவு விதிமுறைகள் (Attendance Regulations):**\n\nபருவத் தேர்வுகள் எழுத ஒவ்வொரு பாடத்திலும் குறைந்தபட்சம் **75% வருகைப்பதிவு கட்டாயமாகும்**.\n\n• **75% மற்றும் அதற்கு மேல்:** பருவத் தேர்வை எவ்வித தடையுமின்றி எழுதலாம்.\n• **65% முதல் 74% வரை:** உரிய மருத்துவச் சான்றிதழ் அல்லது On Duty (OD) சான்றுடன் வருகைக் குழுவின் அனுமதியுடன் **அபராதக் கட்டணம் (Condonation Fine)** செலுத்தி தேர்வு எழுத அனுமதிக்கப்படுவர்.\n• **65%-க்கு கீழ் (அல்லது அபராத அனுமதியின்றி):** பருவத் தேர்வு எழுத **கண்டிப்பாக அனுமதியில்லை**! அத்தகைய மாணவர்கள் படிப்பு முடிந்து மீண்டும் அந்தப் பருவத்தை (Repeat the Course) படிக்க வேண்டும்.\n\n• **விடுப்பு மற்றும் OD:** விடுப்பு எடுத்த 3 நாட்களுக்குள் வழிகாட்டி (Mentor) மற்றும் துறைத்தலைவரிடம் விண்ணப்பிக்க வேண்டும்.`,
        category: "வருகைப்பதிவு & விதிகள்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "📝 CIA மதிப்பெண்கள்",
          "🎓 தேர்ச்சி மதிப்பெண்கள்",
          "🕒 கல்லூரி நேரங்கள்"
        ]
      };
    }

    // 8. CIA Internal Marks in Tamil
    if (/சிஐஏ|அகமதிப்பீடு|இன்டர்னல்|cia|internal marks/i.test(query)) {
      return {
        answer: `📝 **தொடர் அகமதிப்பீடு (CIA - 25 மதிப்பெண்கள் விவரம்):**\n\nஒவ்வொரு தியரி பாடத்திலும் 100 மதிப்பெண்களில் 25 மதிப்பெண்கள் அகமதிப்பீடாகவும் (CIA), 75 மதிப்பெண்கள் பருவத் தேர்வாகவும் கணக்கிடப்படுகிறது:\n\n• **பகுதி 1 - மத்திய அகத்தேர்வுகள்:** **10 மதிப்பெண்கள்** (இரண்டு தேர்வுகள் நடத்தப்பட்டு, அவற்றின் சராசரி வழங்கப்படும்).\n• **பகுதி 2 - ஒப்படைப்பு (Assignment):** **5 மதிப்பெண்கள்**.\n• **பகுதி 3 - வருகைப்பதிவு (Attendance):** **5 மதிப்பெண்கள்** (95-100%: 5, 85-94%: 4, 75-84%: 3, 50-74%: 2 மதிப்பெண்கள்).\n• **பகுதி 4 - கருத்தரங்கம் / வினாடி வினா (Seminar/Quiz):** **5 மதிப்பெண்கள்**.\n\n> **முக்கிய குறிப்பு:** பருவத்தின் இறுதியில் பெறப்படும் CIA மதிப்பெண்ணே இறுதியானது; அதை பின்னர் உயர்த்த முடியாது!`,
        category: "தேர்வுகள் & மதிப்பெண்கள்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🎓 தேர்ச்சி மதிப்பெண்கள்",
          "📊 வருகைப்பதிவு விதிகள்",
          "🕒 கல்லூரி நேரங்கள்"
        ]
      };
    }

    // 9. Passing Minimum in Tamil
    if (/தேர்ச்சி|பாஸ் மார்க்|பாசிங்|pass mark|passing minimum/i.test(query)) {
      return {
        answer: `🎓 **பருவத் தேர்வு குறைந்தபட்ச தேர்ச்சி மதிப்பெண்கள் (Passing Minimum):**\n\n**இளங்கலை பட்டப்படிப்புகள் (UG):**\n• தியரி பாடம்: 75 மதிப்பெண் பருவத்தேர்வில் குறைந்தபட்சம் **27 மதிப்பெண்கள்** எடுக்க வேண்டும்.\n• CIA + பருவத்தேர்வு சேர்த்து மொத்தம் 100-க்கு குறைந்தபட்சம் **40 மதிப்பெண்கள்** பெற்றால் தேர்ச்சி.\n\n**முதுகலை பட்டப்படிப்புகள் (PG):**\n• தியரி பாடம்: 75 மதிப்பெண் பருவத்தேர்வில் குறைந்தபட்சம் **34 மதிப்பெண்கள்** எடுக்க வேண்டும்.\n• CIA + பருவத்தேர்வு சேர்த்து மொத்தம் 100-க்கு குறைந்தபட்சம் **50 மதிப்பெண்கள்** பெற்றால் தேர்ச்சி.`,
        category: "தேர்வுகள் & மதிப்பெண்கள்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "📝 CIA மதிப்பெண்கள்",
          "📊 வருகைப்பதிவு விதிகள்",
          "🕒 கல்லூரி நேரங்கள்"
        ]
      };
    }

    // 10. History in Tamil
    if (/வரலாறு|தோற்றம்|1889|history/i.test(query)) {
      return {
        answer: `🏛️ **மதுரைக் கல்லூரியின் 135+ ஆண்டு வரலாற்றுச் சுருக்கம்:**\n\n• **1856:** மெக்காலே ஆணைப்படி அரசு ஜில்லா பள்ளியாகத் தொடங்கப்பட்டது.\n• **1889:** மதுரை சுதேச பள்ளிக் குழு பொறுப்பேற்று 'மதுரைக் கல்லூரி' நிறுவப்பட்டது.\n• **1937:** ராபர்ட் எஸ். பிஷர் மற்றும் ராஜா சர் அண்ணாமலை செட்டியார் நன்கொடையால் தற்போதைய 43 ஏக்கர் வித்யா நகர் வளாகத்திற்கு மாற்றப்பட்டது.\n• **1947:** டிவிஎஸ் நிறுவனம் வழங்கிய ₹1 லட்சம் நன்கொடையில் டிவிஎஸ் விடுதி கட்டப்பட்டது.\n• **1949:** மதுரை மில்ஸ் நிறுவன நன்கொடையில் ஹார்வி நூலகம் அமைக்கப்பட்டது.\n• **1978:** யுஜிசி (UGC) மூலம் தமிழ்நாட்டின் முதல் தொகுதியில் **தன்னாட்சித் தகுதி (Autonomy)** வழங்கப்பட்டது!\n• **1983:** வேலைவாய்ப்பு நோக்கில் சுயநிதிப் பிரிவு (Self-Finance) தொடங்கப்பட்டது.\n\nகல்லூரியின் பொன்மொழி: **'வித்யா தர்மேண சோபதே'** (தர்ம நெறியுடன் கூடிய கல்வியே ஒளிர்கிறது).`,
        category: "கல்லூரி வரலாறு",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🕒 கல்லூரி நேரங்கள்",
          "💻 SF பாடப்பிரிவுகள்",
          "📍 முகவரி & தொடர்பு"
        ]
      };
    }

    // 11. Principal in Tamil
    if (/முதல்வர்|பிரின்சிபால்|principal|xavier/i.test(query)) {
      return {
        answer: `மதுரைக் கல்லூரியின் தற்போதைய முதல்வர் **முனைவர் ஏ. சேவியர் (Dr. A. Xavier)**, M.Sc., M.Phil., B.Ed., Ph.D. ஆவார்.\n\n• **அலுவலகம்:** முதல்வர் அலுவலகம், பிரதான நிர்வாகக் கட்டிடம்\n• **மின்னஞ்சல்:** principal@maduracollege.edu.in\n• **தொலைபேசி:** (0452) 2673354 / 2672049`,
        category: "நிர்வாகம்",
        isDirectMatch: true,
        suggestedFollowUps: [
          "🕒 கல்லூரி நேரங்கள்",
          "📍 முகவரி & தொடர்பு"
        ]
      };
    }

    // 12. Fallback in Tamil
    return {
      answer: `மன்னிக்கவும், "${raw}" பற்றிய நேரடித் தகவல் எனது கையேட்டில் இல்லை. ஆனால் உங்களுக்கு உதவ நான் தயாராக உள்ளேன்! 😊\n\nநீங்கள் என்னிடம் கேட்கக்கூடிய முக்கிய தகவல்கள்:\n\n• **சுயநிதி (SF) நேரம்:** காலை 08:45 முதல் மதியம் 02:15 வரை\n• **அரசு உதவிபெறும் (Aided) நேரம்:** காலை 09:45 முதல் மதியம் 03:15 வரை\n• **SF பாடப்பிரிவுகள்:** B.Sc. கணினி அறிவியல், B.Com CA, M.Sc. கணினி அறிவியல்\n• **வருகைப்பதிவு:** கட்டாய 75% வருகை விதிகள் & அபராதம்\n• **CIA மதிப்பெண்கள்:** 25 மதிப்பெண் கணக்கீட்டு முறை\n• **தேர்ச்சி மதிப்பெண்கள்:** UG: 40/100, PG: 50/100\n• **ஹார்வி நூலகம்:** காலை 09:30 முதல் மாலை 05:30 வரை`,
      suggestedFollowUps: [
        "🕒 SF நேரம் (காலை 8:45)",
        "🕒 Aided நேரம் (காலை 9:45)",
        "💻 SF பாடப்பிரிவுகள்",
        "📊 75% வருகைப்பதிவு விதி"
      ]
    };
  }

  // ==========================================
  // ENGLISH HANDLER
  // ==========================================

  // 1. Natural Conversational Greetings (like ChatGPT)
  if (/^(hi|hello|hey|hai|helo|vanakkam|namaste|good\s*(morning|afternoon|evening)|yo|hola|greetings)\b/i.test(query)) {
    const greetings = [
      "Hello! 👋 It's wonderful to connect with you! I am your Campus Advisor for The Madura College. How can I help you today? You can ask me about Self-Finance (SF) or Aided timings, courses, attendance rules, exams, or fees! You can also switch to தமிழ் anytime.",
      "Hi there! 😊 Great to hear from you! How can I assist you with The Madura College today? Ask me anything about classes, SF stream, admission, or campus facilities. Feel free to chat in English or தமிழ்!",
      "Hello! Welcome! I'm here to chat and guide you through anything about The Madura College. Looking for class timings, degree programmes, or exam guidelines?"
    ];
    const pickedGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    return {
      answer: pickedGreeting,
      category: "Greeting",
      suggestedFollowUps: [
        "🕒 SF Timings (8:45 AM)",
        "🕒 Aided Timings (9:45 AM)",
        "💻 SF Courses & Degrees",
        "தமிழ் (Tamil Conversation)"
      ]
    };
  }

  // 2. Friendly Chit-Chat (How are you, Who are you, etc.)
  if (/^how are you|how('s| is) it going|how are you doing/i.test(query)) {
    return {
      answer: "I'm doing wonderful, thank you for asking! 😊 I'm right here and ready to help you navigate anything at The Madura College. How are your classes or admission preparations going? What can I look up for you today?",
      category: "Conversation",
      suggestedFollowUps: [
        "🕒 SF Timings (8:45 AM)",
        "🕒 Aided Timings (9:45 AM)",
        "🎓 Degree Catalog",
        "📝 CIA Marks Breakdown"
      ]
    };
  }

  if (/who are you|what is your name|what can you do|what are you/i.test(query)) {
    return {
      answer: "I am **The Madura College Campus Advisor**! 🎓\n\nJust like ChatGPT, you can converse with me naturally in either **English or தமிழ் (Tamil)**. I have complete knowledge of our official Student Handbook, Autonomous Examination regulations, and campus departments.\n\nHere is what you can ask me about:\n• **Self-Financed (SF) & Aided Stream Timings** (SF: 8:45 AM – 2:15 PM | Aided: 9:45 AM – 3:15 PM)\n• **Degree Programmes Offered** (B.Sc., B.Com, M.Sc., Ph.D.)\n• **Attendance Rules** (Mandatory 75%, Condonation fine, OD rules)\n• **Continuous Internal Assessment (CIA - 25 marks)**\n• **Passing Minimum & Autonomous Grading (UG: 40, PG: 50)**\n• **Malpractice Penalties & Campus Discipline**\n• **Harvey Library Hours & E-Resources**\n• **Fee Payment Deadlines & Online Portals**",
      category: "Assistant Info",
      suggestedFollowUps: [
        "🕒 SF Timings (8:45 AM)",
        "💻 SF Courses Offered",
        "📊 75% Attendance Rule",
        "தமிழ் (Switch to Tamil)"
      ]
    };
  }

  if (/^(thanks|thank you|thx|tq|appreciate it|super|great|awesome|cool)\b/i.test(query)) {
    return {
      answer: "You're very welcome! 😊 Always happy to help. Let me know if you need any other information about college life, academics, or schedules. Have a great day ahead!",
      category: "Polite",
      suggestedFollowUps: [
        "🕒 SF Timings (8:45 AM)",
        "🕒 Aided Timings (9:45 AM)",
        "📝 CIA Marks",
        "📍 Campus Contact"
      ]
    };
  }

  if (/^(ok|okay|k|alright|fine|got it|understood)\b/i.test(query)) {
    return {
      answer: "Glad to help! 👍 If you have more questions regarding Self-Finance, courses, exams, or fees, feel free to ask anytime.",
      category: "Polite",
      suggestedFollowUps: [
        "🕒 SF Timings",
        "💻 SF Courses",
        "📊 Attendance Rules"
      ]
    };
  }

  if (/^(bye|goodbye|see you|tata|cya)\b/i.test(query)) {
    return {
      answer: "Goodbye! 👋 Wishing you great success in your studies and career at The Madura College. Feel free to come back whenever you have questions!",
      category: "Farewell"
    };
  }

  // 3. SPECIFIC QUERY: Time for Self-Finance / SF Timings
  const isSfTimeQuery = (
    /\b(sf|self\s*finance|self\s*financed|self\s*financing|s\.f\.?)\b/i.test(query) &&
    /\b(time|timing|timings|hour|hours|schedule|routine|period|bell|class hours|when does)\b/i.test(query)
  ) || /^(time for self finance|time for self-finance|time for sf|sf time|sf timing|sf timings|self finance time|self finance timing|self finance timings|sf hours|self finance hours)$/i.test(query);

  if (isSfTimeQuery) {
    return {
      answer: `🕒 **Self-Financed (SF) Stream Daily Timings**\n\nThe Self-Financed (SF) stream operates on a morning schedule across the college's 6-Day Order cycle:\n\n• **Overall Class Hours:** **08:45 AM – 02:15 PM** (Morning Shift)\n• **Daily Structure:** 5 one-hour periods with a 20-minute morning interval\n\n**Period-by-Period Schedule:**\n• **Period 1:** 08:45 AM – 09:45 AM\n• **Period 2:** 09:45 AM – 10:40 AM\n• **Morning Interval Break:** 10:40 AM – 11:00 AM (20 minutes)\n• **Period 3:** 11:00 AM – 12:00 PM\n• **Period 4:** 12:00 PM – 01:05 PM\n• **Period 5:** 01:15 PM – 02:15 PM\n\n*(Note: In contrast, the Regular Aided Stream operates during the day shift from **09:45 AM to 03:15 PM** with a 40-minute lunch break from 12:40 PM to 01:20 PM).*`,
      sourceTopic: "Self-Financed (SF) Stream Class Timings",
      category: "Self-Financed (SF) Stream",
      isDirectMatch: true,
      suggestedFollowUps: [
        "💻 SF Courses & Degrees",
        "🕒 Aided Stream Timings",
        "📋 SF Admission Guidelines",
        "📊 75% Attendance Rule"
      ]
    };
  }

  // 4. SPECIFIC QUERY: Self-Finance (SF) general / "SF" / "Self Finance"
  const isSfGeneralQuery = (
    /^(sf|s\.f\.?)$/i.test(query) ||
    /^(self finance|self-finance|self financing|self-financing|self financed)$/i.test(query) ||
    /\b(sf stream|sf courses|sf course|sf department|sf programmes|self finance courses|what is sf)\b/i.test(query)
  );

  if (isSfGeneralQuery) {
    return {
      answer: `🎓 **The Madura College — Self-Financed (SF) Stream**\n\nEstablished in 1983, the Self-Financed (SF) stream provides high-quality, industry-aligned undergraduate and postgraduate degree programmes under UGC Autonomous regulations.\n\n🕒 **Daily Class Timings:**\n• **08:45 AM – 02:15 PM** (Morning Shift across the 6-Day Order system)\n\n📚 **Key Programmes Offered in SF Stream:**\n• **B.Sc. Computer Science** (Code: UG-CSC-01 | 60 seats | Eligibility: +2 with Maths/CS)\n• **B.Com. (Computer Applications)** (Code: UG-COM-02 | 60 seats | Eligibility: +2 with Commerce/Accountancy/CS)\n• **M.Sc. Computer Science** (Code: PG-CSC-01 | 30 seats | Advanced Machine Learning, Cloud, and Data Analytics)\n• **Ph.D. & Research Programmes** in Computer Science and Commerce\n\n🔬 **Specialized Laboratories & Infrastructure:**\n• Dedicated **AI & Robotics Research Lab**\n• High-performance computer centres with high-speed internet\n• Access to DST-FIST analytical instrumentation & Harvey Digital Library\n• Active on-campus recruitment with top tech recruiters (Zoho, TCS, Infosys, Wipro, CTS)\n\n📋 **Academic Standards & Degree:**\n• Outcome-Based Education (OBE) under the Autonomous CBCS framework\n• Same strict **75% minimum attendance rule**\n• Autonomous Continuous Internal Assessment (CIA) & COE examinations\n• Degree officially awarded by **Madurai Kamaraj University (MKU)**`,
      sourceTopic: "Self-Financed (SF) Stream — Overview & Programmes",
      category: "Self-Financed (SF) Stream",
      isDirectMatch: true,
      suggestedFollowUps: [
        "🕒 SF Timings (8:45 AM)",
        "🕒 Aided Stream Timings (9:45 AM)",
        "📋 How to Apply for SF Stream",
        "💼 Top Placement Recruiters"
      ]
    };
  }

  // 5. SPECIFIC QUERY: Aided stream timing
  const isAidedTimeQuery = (
    /\b(aided|regular)\b/i.test(query) &&
    /\b(time|timing|timings|hour|hours|schedule|routine|period|bell|class hours)\b/i.test(query)
  ) || /^(aided time|aided timing|aided timings|regular time|regular timing|time for aided)$/i.test(query);

  if (isAidedTimeQuery) {
    return {
      answer: `🕒 **Regular (Aided) Stream Class Timings**\n\nThe Regular Aided stream operates in the day shift across the college's 6-Day Order cycle:\n\n• **Overall Class Hours:** **09:45 AM – 03:15 PM** (Day Shift)\n• **Daily Structure:** 5 one-hour periods + 40-minute lunch break\n\n**Period-by-Period Schedule:**\n• **Hour I:** 09:45 AM – 10:40 AM\n• **Hour II:** 10:45 AM – 11:40 AM\n• **Hour III:** 11:45 AM – 12:40 PM\n• **Lunch Break:** 12:40 PM – 01:20 PM (40 minutes)\n• **Hour IV:** 01:20 PM – 02:15 PM\n• **Hour V:** 02:15 PM – 03:15 PM\n\n*(Note: In contrast, the Self-Financed SF stream runs in the morning shift from **08:45 AM to 02:15 PM**).*`,
      sourceTopic: "Regular (Aided) Stream Class Timings",
      category: "Regular (Aided) Stream",
      isDirectMatch: true,
      suggestedFollowUps: [
        "🕒 SF Timings (8:45 AM)",
        "📊 75% Attendance Rule",
        "📝 CIA Marks Breakdown",
        "💰 Aided Fee Structure"
      ]
    };
  }

  // 6. SPECIFIC QUERY: General College Timings
  if (/^(time|timing|timings|hours|class hours|college hours|college timing|college timings|daily timing|schedule)$/i.test(query) ||
      (/\b(timing|timings|class hours)\b/i.test(query) && !/exam/i.test(query))) {
    return {
      answer: `🕒 **The Madura College — Daily Working Hours**\n\nThe college follows a 6-Day Order cycle with two distinct instructional shifts:\n\n1. **Self-Financed (SF) Stream (Morning Shift):**\n   • **08:45 AM – 02:15 PM**\n   • 5 one-hour instructional periods\n   • Morning Interval: 10:40 AM – 11:00 AM\n\n2. **Regular (Aided) Stream (Day Shift):**\n   • **09:45 AM – 03:15 PM**\n   • 5 one-hour instructional periods\n   • Lunch Break: 12:40 PM – 01:20 PM\n\n*(All students must be inside their classrooms before the commencement bell).*`,
      sourceTopic: "Class Hours & Daily College Timings (Aided & SF)",
      category: "Schedule & Routine",
      isDirectMatch: true,
      suggestedFollowUps: [
        "🕒 SF Timings Period Breakdown",
        "🕒 Aided Timings Period Breakdown",
        "💻 SF Courses Offered",
        "📊 75% Attendance Rule"
      ]
    };
  }

  // 7. Principal / Administration specific
  if (/principal|head of institution|xavier|who is the principal/i.test(query)) {
    return {
      answer: `The Principal of The Madura College (Autonomous) is **Dr. A. Xavier**, M.Sc., M.Phil., B.Ed., Ph.D.\n\n• **Office:** Principal's Office, Main Administrative Block\n• **Email:** principal@maduracollege.edu.in\n• **Phone:** (0452) 2673354 / 2672049\n\nYou can also visit the **Administration** page to view the Principal's message and board members.`,
      sourceTopic: "Administration & Leadership",
      category: "Administration",
      isDirectMatch: true,
      suggestedFollowUps: [
        "🕒 College Timings",
        "🏛️ College History (1889)",
        "📍 Campus Contact Details"
      ]
    };
  }

  // 8. Match topics with scoring
  let bestTopic: HandbookTopic | null = null;
  let highestScore = 0;

  for (const topic of HANDBOOK_TOPICS) {
    let score = 0;

    for (const kw of topic.keywords) {
      if (query.includes(kw)) {
        score += 4;
      }
    }

    const titleWords = topic.title.toLowerCase().split(/\s+/);
    for (const tw of titleWords) {
      if (tw.length > 3 && query.includes(tw)) {
        score += 3;
      }
    }

    for (const detail of topic.details) {
      if (detail.toLowerCase().includes(query)) {
        score += 5;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestTopic = topic;
    }
  }

  if (bestTopic && highestScore >= 3) {
    let answerText = `**${bestTopic.title}**\n\n${bestTopic.summary}\n\n`;

    answerText += bestTopic.details
      .map(d => d.startsWith("•") || d.startsWith("1.") || d.startsWith("2.") ? d : `• ${d}`)
      .join("\n");

    if (bestTopic.officialRules && bestTopic.officialRules.length > 0) {
      answerText += `\n\n**Note:** ` + bestTopic.officialRules.join(" ");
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

  // 9. Intelligent, Friendly ChatGPT-Style Fallback
  return {
    answer: `I don't have the exact record for "${raw}" in our student handbook, but I'm here to help you find what you need! 😊\n\nHere are some of the most popular topics you can ask me about:\n\n• **Self-Financed (SF) Stream:** Timings (08:45 AM – 02:15 PM), B.Sc. CS, B.Com CA, M.Sc. CS\n• **Regular Aided Stream:** Timings (09:45 AM – 03:15 PM), Science, Arts & Commerce\n• **Attendance Requirements:** Mandatory 75%, Condonation fine (65-75%), Repeat course (<65%)\n• **CIA Internal Marks:** 25 marks breakdown (10 test + 5 assignment + 5 attendance + 5 seminar)\n• **Semester Exam Passing:** UG theory (27/75 & 40/100) | PG theory (34/75 & 50/100)\n• **Harvey Central Library:** 09:30 AM – 05:30 PM, INFLIBNET N-LIST e-journals\n• **College Fees:** Online portal, due dates, defaulter roll removal rules\n• **Placements:** TVS, TCS, Zoho, Infosys, Wipro on-campus recruitment`,
    suggestedFollowUps: [
      "🕒 SF Timings (8:45 AM)",
      "🕒 Aided Timings (9:45 AM)",
      "💻 SF Courses Offered",
      "தமிழ் (Switch to Tamil)"
    ]
  };
}
