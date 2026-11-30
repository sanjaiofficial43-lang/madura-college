import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Send, Sparkles, Clock, GraduationCap, RotateCcw, Building2,
  Volume2, VolumeX, Copy, Check, Maximize2, Minimize2,
  Mic, MicOff, Briefcase, HelpCircle, Languages, UserCheck, Calendar
} from 'lucide-react';
import { answerCollegeQuery, BotResponse, Language, containsTamil } from '../utils/chatbotBrain';
import { PageId } from '../types';

/**
 * Unique Non-Robotic Heritage Emblem for The Madura College Chatbot
 * Combines the Sacred Flame of Wisdom (அறிவு தீபம் / Deepam) with the Open Book of Knowledge
 * Inspired by the college motto: "Vidya Dharmena Shobathe" (Learning Shines with Righteousness)
 */
export const WisdomFlameIcon: React.FC<{ className?: string }> = ({ className = "w-7 h-7" }) => (
  <svg 
    viewBox="0 0 36 36" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="mcFlameOuter" x1="18" y1="3" x2="18" y2="23" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="20%" stopColor="#FDE047" />
        <stop offset="55%" stopColor="#F59E0B" />
        <stop offset="85%" stopColor="#EA580C" />
        <stop offset="100%" stopColor="#DC2626" />
      </linearGradient>
      <linearGradient id="mcFlameInner" x1="18" y1="9" x2="18" y2="21" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#FEF08A" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
      <linearGradient id="mcBookWings" x1="6" y1="21" x2="30" y2="31" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="50%" stopColor="#6366F1" />
        <stop offset="100%" stopColor="#818CF8" />
      </linearGradient>
      <filter id="mcFlameGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1" result="glow" />
        <feComposite in="SourceGraphic" in2="glow" operator="over" />
      </filter>
    </defs>

    <path d="M18 1.5L19 4L21.5 5L19 6L18 8.5L17 6L14.5 5L17 4L18 1.5Z" fill="#FDE047" />
    <circle cx="8.5" cy="8.5" r="1.2" fill="#FDE047" opacity="0.9" />
    <circle cx="27.5" cy="9.5" r="1.2" fill="#FDE047" opacity="0.9" />

    <path 
      d="M18 3.5C15.5 8 12.5 11.5 12.5 16.5C12.5 20.2 15 23 18 23C21 23 23.5 20.2 23.5 16.5C23.5 11.5 20.5 8 18 3.5Z" 
      fill="url(#mcFlameOuter)"
      filter="url(#mcFlameGlow)"
    />
    <path 
      d="M18 9.5C16.8 12.2 15.2 14 15.2 17C15.2 18.8 16.4 20.5 18 20.5C19.6 20.5 20.8 18.8 20.8 17C20.8 14 19.2 12.2 18 9.5Z" 
      fill="url(#mcFlameInner)" 
    />
    <path 
      d="M6 24.5C10.5 22.5 14.5 23.5 17.5 25V30C14.5 28.5 10.5 27.5 6 29.5V24.5Z" 
      fill="url(#mcBookWings)" 
      stroke="#E0E7FF" 
      strokeWidth="0.75" 
      strokeLinejoin="round" 
    />
    <path 
      d="M30 24.5C25.5 22.5 21.5 23.5 18.5 25V30C21.5 28.5 25.5 27.5 30 29.5V24.5Z" 
      fill="url(#mcBookWings)" 
      stroke="#E0E7FF" 
      strokeWidth="0.75" 
      strokeLinejoin="round" 
    />
    <ellipse cx="18" cy="24.5" rx="2.5" ry="1.2" fill="#FDE047" />
    <line x1="18" y1="24.8" x2="18" y2="30.2" stroke="#FEF08A" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  sourceTopic?: string;
  category?: string;
  suggestedFollowUps?: string[];
  isLanguagePrompt?: boolean;
  image?: string;
  imageCaption?: string;
  imageSubcaption?: string;
}

interface CollegeChatbotProps {
  onNavigate?: (page: PageId) => void;
}

export const CollegeChatbot: React.FC<CollegeChatbotProps> = ({ onNavigate: _onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [lang, setLang] = useState<Language>('en');
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  const getInitialWelcomeMessage = (selectedLang: Language): Message => {
    if (selectedLang === 'ta') {
      return {
        id: 'welcome-ta',
        sender: 'bot',
        text: "வணக்கம்! 🙏 நான் **மதுரைக் கல்லூரி வளாக வழிகாட்டி (Campus Advisor)**.\n\nநமது கல்லூரி முதல்வர் **Dr. A. சேவியர்**, துறைத் தலைவர்கள் (HODs), NCC/NSS/YRC ஒருங்கிணைப்பாளர்கள், அல்லது Retest, 65–74% Condonation, இலவச பஸ் பாஸ், SF நேரங்கள், வேலைவாய்ப்பு என மாணவர்கள் கேட்கும் எதையும் தமிழில் இயல்பாகக் கேளுங்கள்!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        category: "வளாக வழிகாட்டி",
        isLanguagePrompt: false,
        suggestedFollowUps: [
          "👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள் யார்?",
          "🩺 CIA தேர்வு தவறினால் Retest எழுதலாமா?",
          "⚠️ வருகை 75% கீழ் இருந்தால் என்ன ஆகும்?",
          "🌐 English-ல் மாற்றவும்"
        ]
      };
    }

    return {
      id: 'welcome-bilingual',
      sender: 'bot',
      text: "Vanakkam & Welcome! 🙏 I am **The Madura College Campus Advisor**.\n\nAsk me real campus questions—like who our Principal & Coordinators are, what to do if you miss an internal test, condonation rules, Bonafide/Bus Pass, HOD contacts, or placements—in **English** or **தமிழ் (Tamil)**!\n\nChoose your preferred language / உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்:",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      category: "Language & Campus Advisor",
      isLanguagePrompt: true,
      suggestedFollowUps: [
        "🇮🇳 தமிழ் (Tamil Conversation)",
        "🌐 English (Continue in English)",
        "👨‍🎓 Who is our Principal & Coordinators?",
        "🩺 Absent for internal test — can I write retest?"
      ]
    };
  };

  const [messages, setMessages] = useState<Message[]>([getInitialWelcomeMessage('en')]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        setSpeechSupported(true);
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = lang === 'ta' ? 'ta-IN' : 'en-US';

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInput(transcript);
          setIsListening(false);
          handleSend(transcript);
        };

        recognition.onerror = () => {
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [lang]);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, messages, isTyping]);

  const toggleLanguage = (targetLang?: Language) => {
    const newLang = targetLang || (lang === 'en' ? 'ta' : 'en');
    setLang(newLang);
    if (recognitionRef.current) {
      recognitionRef.current.lang = newLang === 'ta' ? 'ta-IN' : 'en-US';
    }

    if (newLang === 'ta') {
      handleSend("தமிழ்");
    } else {
      handleSend("English");
    }
  };

  const toggleListening = () => {
    if (!speechSupported || !recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.lang = lang === 'ta' ? 'ta-IN' : 'en-US';
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        setIsListening(false);
      }
    }
  };

  const handleCopy = (id: string, text: string) => {
    const plainText = text.replace(/[*#_`]/g, '');
    navigator.clipboard.writeText(plainText).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const handleSpeak = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const plainText = text.replace(/[*#_`•]/g, ' ');
    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.lang = containsTamil(plainText) || lang === 'ta' ? 'ta-IN' : 'en-US';
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const handleSend = (textToSend?: string) => {
    const rawQuery = (textToSend || input).trim();
    if (!rawQuery) return;

    if (rawQuery.includes("தமிழ் (Tamil Conversation)") || rawQuery === "தமிழ்" || rawQuery.includes("Switch to Tamil")) {
      setLang('ta');
    } else if (rawQuery.includes("English (Continue in English)") || rawQuery === "English" || rawQuery.includes("English-ல் மாற்றவும்")) {
      setLang('en');
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: rawQuery,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response: BotResponse = answerCollegeQuery(rawQuery, lang);

      if (response.switchedLanguage) {
        setLang(response.switchedLanguage);
      }

      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: response.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sourceTopic: response.sourceTopic,
        category: response.category,
        suggestedFollowUps: response.suggestedFollowUps,
        image: response.image,
        imageCaption: response.imageCaption,
        imageSubcaption: response.imageSubcaption,
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 280);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleResetChat = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    }
    setMessages([getInitialWelcomeMessage(lang)]);
  };

  return (
    <>
      {/* Floating Action Button with Unique Flame of Wisdom Emblem */}
      <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
        {!isOpen && (
          <div className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-slate-950 via-[#002147] to-[#0a2e5c] text-white text-[11px] font-semibold px-3.5 py-1.5 rounded-full shadow-xl border border-amber-400/50 mb-2.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span className="text-amber-200">
              {lang === 'ta' ? 'மாணவர் வழிகாட்டி (தமிழ்/EN)' : 'Campus Advisor (EN/தமிழ்)'}
            </span>
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          </div>
        )}

        <button
          onClick={() => setIsOpen(prev => !prev)}
          className={`relative group flex items-center justify-center p-3.5 sm:p-4 rounded-full shadow-2xl transition-all duration-300 active:scale-95 touch-manipulation ${
            isOpen 
              ? 'bg-gradient-to-tr from-rose-600 to-red-500 text-white rotate-90 scale-95 shadow-red-500/30' 
              : 'bg-gradient-to-tr from-slate-950 via-[#002147] to-[#0a2e5c] text-white hover:scale-105 shadow-[0_10px_35px_-5px_rgba(245,158,11,0.45)] border-2 border-amber-400/80'
          }`}
          aria-label="Toggle College Campus Advisor"
          title="The Madura College Campus Advisor"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <div className="relative flex items-center justify-center">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <WisdomFlameIcon className="w-8 h-8 drop-shadow-[0_2px_8px_rgba(251,191,36,0.5)] group-hover:scale-110 transition-transform" />
              </div>
              <span className="absolute -top-1.5 -right-1.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400 border-2 border-slate-950"></span>
              </span>
            </div>
          )}
        </button>
      </div>

      {/* Chatbot Window */}
      {isOpen && (
        <div 
          className={`fixed bottom-20 right-2 left-2 sm:left-auto sm:right-6 sm:bottom-24 bg-white rounded-3xl shadow-2xl border border-slate-200 z-50 flex flex-col overflow-hidden animate-in slide-in-from-bottom-3 duration-300 transition-all ${
            isExpanded 
              ? 'w-auto sm:w-[680px] h-[85vh] sm:h-[720px] max-h-[92vh]' 
              : 'w-auto sm:w-[450px] h-[75vh] sm:h-[610px] max-h-[84vh]'
          }`}
          role="dialog"
          aria-label="The Madura College Campus Advisor"
        >
          {/* Header Strip */}
          <div className="bg-gradient-to-r from-slate-950 via-[#002147] to-[#0a2e5c] p-3.5 sm:p-4 text-white flex items-center justify-between border-b border-amber-400/30 shadow-md shrink-0">
            <div className="flex items-center space-x-3 min-w-0">
              <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-300 to-yellow-200 p-[1.5px] shadow-lg shrink-0">
                <div className="w-full h-full bg-gradient-to-br from-slate-950 to-[#002147] rounded-2xl flex items-center justify-center p-1">
                  <WisdomFlameIcon className="w-7 h-7 drop-shadow-sm" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-950"></span>
              </div>

              <div className="min-w-0">
                <div className="flex items-center space-x-1.5">
                  <h3 className="font-sans font-bold text-sm sm:text-base text-white truncate tracking-tight">
                    {lang === 'ta' ? 'மதுரைக் கல்லூரி' : 'The Madura College'}
                  </h3>
                  <span className="text-[10px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-400/40 font-mono font-bold">
                    1889
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 font-sans flex items-center space-x-1 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span>
                  <span>
                    {lang === 'ta' ? 'மாணவர் வழிகாட்டி (SF & Aided)' : 'Campus Advisor • SF & Aided Guide'}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1.5">
              <button
                onClick={() => toggleLanguage()}
                className="px-2.5 py-1 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-400/40 text-xs font-bold transition-all flex items-center space-x-1 shadow-2xs"
                title={lang === 'en' ? "Switch to தமிழ் (Tamil)" : "Switch to English"}
              >
                <Languages className="w-3.5 h-3.5 text-amber-300" />
                <span>{lang === 'en' ? 'தமிழ்' : 'English'}</span>
              </button>

              <button
                onClick={() => setIsExpanded(prev => !prev)}
                className="hidden sm:flex p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title={isExpanded ? "Minimize Window" : "Expand Window"}
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={handleResetChat}
                className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title={lang === 'ta' ? "உரையாடலை மீட்டமை" : "Reset Chat"}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title={lang === 'ta' ? "மூடு" : "Close Chat"}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Student-Focused Quick Questions Strip */}
          <div className="bg-slate-50 border-b border-slate-200/80 px-3 py-2 flex items-center space-x-2 overflow-x-auto text-[11px] font-sans shrink-0 scrollbar-none">
            {lang === 'ta' ? (
              <>
                <button
                  onClick={() => handleSend("முதல்வர் & ஒருங்கிணைப்பாளர்கள் யார்?")}
                  className="px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 text-amber-900 font-semibold border border-amber-300 hover:border-amber-500 hover:shadow-xs shrink-0 flex items-center space-x-1.5 transition-all"
                >
                  <UserCheck className="w-3.5 h-3.5 text-amber-700" />
                  <span>👨‍🎓 முதல்வர் & ஒருங்கிணைப்பாளர்கள்</span>
                </button>
                <button
                  onClick={() => handleSend("மருத்துவக் காரணத்தால் CIA தேர்வு தவறினால் Retest எழுதலாமா?")}
                  className="px-3 py-1.5 rounded-full bg-white text-rose-800 font-semibold border border-rose-200 hover:border-rose-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <span>🩺 CIA தவறினால் Retest?</span>
                </button>
                <button
                  onClick={() => handleSend("வருகை 75% கீழ் இருந்தால் என்ன ஆகும்?")}
                  className="px-3 py-1.5 rounded-full bg-white text-emerald-800 font-semibold border border-emerald-200 hover:border-emerald-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <span>⚠️ வருகை 75% கீழ்?</span>
                </button>
                <button
                  onClick={() => handleSend("Bonafide, TC அல்லது இலவச பேருந்து பாஸ் பெறுவது எப்படி?")}
                  className="px-3 py-1.5 rounded-full bg-white text-indigo-800 font-semibold border border-indigo-200 hover:border-indigo-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <span>🚌 Bonafide / TC / பஸ் பாஸ்</span>
                </button>
                <button
                  onClick={() => handleSend("துறைத் தலைவர்கள் (HODs) பட்டியல்")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                  <span>👩‍🏫 துறைத் தலைவர்கள் (HODs)</span>
                </button>
                <button
                  onClick={() => handleSend("சுயநிதி (SF) கல்லூரி நேரம் என்ன?")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <Clock className="w-3.5 h-3.5 text-amber-700" />
                  <span>🕒 SF நேரம் (8:45 AM)</span>
                </button>
                <button
                  onClick={() => handleSend("எந்த நிறுவனங்கள் வருகின்றன & அதிகபட்ச சம்பளம் என்ன?")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <Briefcase className="w-3.5 h-3.5 text-slate-600" />
                  <span>💼 வேலைவாய்ப்பு & சம்பளம்</span>
                </button>
                <button
                  onClick={() => handleSend("இன்றைய Day Order என்ன?")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <Calendar className="w-3.5 h-3.5 text-slate-600" />
                  <span>📅 இன்றைய Day Order</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleSend("Who is our Principal & Coordinators?")}
                  className="px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 text-amber-900 font-semibold border border-amber-300 hover:border-amber-500 hover:shadow-xs shrink-0 flex items-center space-x-1.5 transition-all"
                >
                  <UserCheck className="w-3.5 h-3.5 text-amber-700" />
                  <span>👨‍🎓 Principal & Coordinators</span>
                </button>
                <button
                  onClick={() => handleSend("Absent for internal test — can I write retest?")}
                  className="px-3 py-1.5 rounded-full bg-white text-rose-800 font-semibold border border-rose-200 hover:border-rose-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <span>🩺 Missed Internal? (Retest)</span>
                </button>
                <button
                  onClick={() => handleSend("What happens if attendance is below 75%?")}
                  className="px-3 py-1.5 rounded-full bg-white text-emerald-800 font-semibold border border-emerald-200 hover:border-emerald-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <span>⚠️ Attendance &lt; 75%?</span>
                </button>
                <button
                  onClick={() => handleSend("How to get Bonafide, TC or Bus Pass?")}
                  className="px-3 py-1.5 rounded-full bg-white text-indigo-800 font-semibold border border-indigo-200 hover:border-indigo-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <span>🚌 Bonafide / TC / Bus Pass</span>
                </button>
                <button
                  onClick={() => handleSend("Who are the Department HODs?")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                  <span>👩‍🏫 Dept HODs</span>
                </button>
                <button
                  onClick={() => handleSend("What are the timings for Self-Finance (SF)?")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <Clock className="w-3.5 h-3.5 text-amber-700" />
                  <span>🕒 SF Timings (8:45 AM)</span>
                </button>
                <button
                  onClick={() => handleSend("Which companies visit & what is highest package?")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <Briefcase className="w-3.5 h-3.5 text-slate-600" />
                  <span>💼 Packages & Recruiters</span>
                </button>
                <button
                  onClick={() => handleSend("Can I get scholarship or hostel seat?")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <Building2 className="w-3.5 h-3.5 text-slate-600" />
                  <span>🎓 Scholarships & Hostel</span>
                </button>
                <button
                  onClick={() => handleSend("What is today's Day Order?")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <Calendar className="w-3.5 h-3.5 text-slate-600" />
                  <span>📅 Today's Day Order</span>
                </button>
              </>
            )}
          </div>

          {/* Messages Viewport */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/70">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div 
                  className={`max-w-[92%] sm:max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-[#002147] to-[#0a2e5c] text-white rounded-tr-xs shadow-md font-medium border border-blue-900'
                      : 'bg-white text-slate-800 rounded-tl-xs border border-slate-200/90 shadow-sm'
                  }`}
                >
                  {/* Category Pill & Actions for Advisor */}
                  {msg.sender === 'bot' && (
                    <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-1.5">
                      <div className="flex items-center space-x-1.5">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        <span className="text-[10px] font-sans font-bold text-amber-800 tracking-wide uppercase">
                          {msg.category || (lang === 'ta' ? "மதுரைக் கல்லூரி மாணவர் வழிகாட்டி" : "The Madura College Advisor")}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleSpeak(msg.id, msg.text)}
                          className="p-1 text-slate-400 hover:text-amber-600 hover:bg-slate-100 rounded transition-colors"
                          title={speakingId === msg.id ? (lang === 'ta' ? "நிறுத்து" : "Stop Reading") : (lang === 'ta' ? "ஒலி வடிவில் கேட்க" : "Listen to Response")}
                        >
                          {speakingId === msg.id ? (
                            <VolumeX className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => handleCopy(msg.id, msg.text)}
                          className="p-1 text-slate-400 hover:text-amber-600 hover:bg-slate-100 rounded transition-colors"
                          title={lang === 'ta' ? "நகலெடு" : "Copy Answer"}
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Principal / Leadership Image Card inside chat when applicable */}
                  {msg.sender === 'bot' && msg.image && (
                    <div className="mb-3 flex items-center space-x-3 p-2.5 rounded-xl bg-gradient-to-r from-navy-surface to-amber-50/70 border border-amber-300/60 shadow-2xs">
                      <img
                        src={msg.image}
                        alt={msg.imageCaption || 'The Madura College Leadership'}
                        className="w-14 h-16 rounded-xl object-cover object-top border-2 border-white shadow-sm shrink-0"
                      />
                      <div className="min-w-0">
                        {msg.imageCaption && (
                          <p className="text-xs sm:text-sm font-extrabold text-navy truncate">
                            {msg.imageCaption}
                          </p>
                        )}
                        {msg.imageSubcaption && (
                          <p className="text-[11px] font-semibold text-amber-800 leading-snug mt-0.5">
                            {msg.imageSubcaption}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Message Body with clean Markdown formatting */}
                  <div className={`whitespace-pre-wrap font-sans space-y-1.5 ${msg.sender === 'user' ? 'text-white' : 'text-slate-700'}`}>
                    {msg.text.split('\n').map((line, lIdx) => {
                      if (line.startsWith('**') && line.endsWith('**')) {
                        return (
                          <p key={lIdx} className={`font-bold mt-1 ${msg.sender === 'user' ? 'text-white' : 'text-slate-900'}`}>
                            {line.replace(/\*\*/g, '')}
                          </p>
                        );
                      }
                      if (line.startsWith('• ') || line.startsWith('- ')) {
                        const content = line.replace(/^[•-]\s+/, '');
                        const parts = content.split(/(\*\*.*?\*\*)/g);
                        return (
                          <div key={lIdx} className="flex items-start space-x-2 pl-1 my-1">
                            <span className="text-amber-500 font-bold shrink-0 leading-5">•</span>
                            <span className="text-slate-800 leading-relaxed">
                              {parts.map((p, pIdx) => {
                                if (p.startsWith('**') && p.endsWith('**')) {
                                  return <strong key={pIdx} className="font-bold text-slate-900">{p.slice(2, -2)}</strong>;
                                }
                                return p;
                              })}
                            </span>
                          </div>
                        );
                      }
                      if (line.startsWith('> ')) {
                        return (
                          <div key={lIdx} className="border-l-3 border-amber-400 pl-2.5 py-1 bg-amber-50/50 rounded-r text-slate-700 text-xs my-1.5 italic">
                            {line.replace('> ', '')}
                          </div>
                        );
                      }
                      const parts = line.split(/(\*\*.*?\*\*)/g);
                      return (
                        <p key={lIdx} className={line.trim() === '' ? 'h-1' : 'leading-relaxed'}>
                          {parts.map((p, pIdx) => {
                            if (p.startsWith('**') && p.endsWith('**')) {
                              return <strong key={pIdx} className={`font-bold ${msg.sender === 'user' ? 'text-white' : 'text-slate-900'}`}>{p.slice(2, -2)}</strong>;
                            }
                            return p;
                          })}
                        </p>
                      );
                    })}
                  </div>

                  {/* Dynamic Follow-Up Chips */}
                  {msg.sender === 'bot' && msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap gap-1.5">
                      <span className="w-full text-[10px] font-semibold text-slate-400 flex items-center space-x-1 mb-0.5">
                        <HelpCircle className="w-2.5 h-2.5" />
                        <span>
                          {msg.isLanguagePrompt 
                            ? (lang === 'ta' ? "மொழியைத் தேர்ந்தெடுக்கவும்:" : "Select your conversation language:") 
                            : (lang === 'ta' ? "அடுத்து கேட்கக்கூடியவை:" : "Ask Next:")}
                        </span>
                      </span>
                      {msg.suggestedFollowUps.map((chip, cIdx) => (
                        <button
                          key={cIdx}
                          onClick={() => handleSend(chip)}
                          className={`text-[11px] font-medium px-3 py-1.5 rounded-full border transition-all text-left flex items-center space-x-1 ${
                            chip.includes("தமிழ்") 
                              ? 'bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300 font-bold shadow-2xs'
                              : chip.includes("English")
                                ? 'bg-blue-100 hover:bg-blue-200 text-blue-900 border-blue-300 font-bold shadow-2xs'
                                : 'bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-900 border-slate-200/80 hover:border-amber-300'
                          }`}
                        >
                          <span>{chip}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  <span className={`block text-[9px] mt-1.5 text-right font-mono ${
                    msg.sender === 'user' ? 'text-blue-200' : 'text-slate-400'
                  }`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center space-x-2 text-slate-500 bg-white p-3 rounded-2xl rounded-tl-xs border border-slate-200 max-w-[60%] shadow-xs">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse delay-100"></span>
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse delay-200"></span>
                <span className="text-xs font-sans text-slate-400 ml-1">
                  {lang === 'ta' ? "பதிலைத் தயாரிக்கிறது..." : "Campus Advisor is thinking..."}
                </span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box Footer */}
          <div className="p-3 bg-white border-t border-slate-200/90 shrink-0">
            <div className="flex items-center space-x-2">
              <div className="relative flex-1 flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    isListening 
                      ? (lang === 'ta' ? "கேட்கிறது... தமிழில் பேசவும்" : "Listening... Speak now")
                      : (lang === 'ta' 
                          ? "கேளுங்கள்: முதல்வர், Retest, பஸ் பாஸ், SF நேரம்..." 
                          : "Ask about Principal, Coordinators, Retest, Bus Pass, HODs...")
                  }
                  className={`w-full pl-3.5 pr-10 py-2.5 rounded-2xl border text-xs sm:text-sm font-medium transition-all shadow-xs ${
                    isListening
                      ? 'border-red-400 ring-2 ring-red-100 bg-red-50/30'
                      : 'border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#002147] focus:ring-2 focus:ring-blue-100'
                  }`}
                />
                {speechSupported && (
                  <button
                    onClick={toggleListening}
                    className={`absolute right-2.5 p-1.5 rounded-xl transition-all ${
                      isListening
                        ? 'bg-rose-500 text-white animate-pulse'
                        : 'text-slate-400 hover:text-amber-600 hover:bg-slate-100'
                    }`}
                    title={isListening ? (lang === 'ta' ? "நிறுத்து" : "Stop Listening") : (lang === 'ta' ? "குரல் வழி உள்ளீடு" : "Voice Input")}
                    type="button"
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                )}
              </div>

              <button
                onClick={() => handleSend()}
                disabled={!input.trim()}
                className={`p-2.5 sm:p-3 rounded-2xl transition-all shadow-sm active:scale-95 touch-manipulation flex items-center justify-center shrink-0 ${
                  input.trim()
                    ? 'bg-gradient-to-r from-[#002147] to-[#0a2e5c] text-amber-300 hover:text-white hover:opacity-95 shadow-blue-900/25 cursor-pointer border border-amber-400/30'
                    : 'bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-200'
                }`}
                title={lang === 'ta' ? "செய்தி அனுப்பு" : "Send Message"}
                aria-label="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-1.5 px-1 flex items-center justify-between text-[10px] text-slate-400 font-sans">
              <span>
                {lang === 'ta' 
                  ? <>அனுப்ப <strong>Enter</strong> அழுத்தவும் • முயற்சி: <em>"முதல்வர் யார்?"</em> அல்லது <em>"Retest"</em></>
                  : <>Press <strong>Enter</strong> to send • Try: <em>"Principal"</em>, <em>"CS HOD"</em>, or <em>"தமிழ்"</em></>
                }
              </span>
              <span className="hidden sm:inline">The Madura College (Autonomous)</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
