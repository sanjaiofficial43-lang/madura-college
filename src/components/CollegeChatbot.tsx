import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Send, Sparkles, Clock, ShieldAlert, 
  GraduationCap, RotateCcw, CheckCircle2, Building2,
  Volume2, VolumeX, Copy, Check, Maximize2, Minimize2,
  Mic, MicOff, BookOpen, Briefcase, HelpCircle, Languages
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
      {/* Outer Flame Gradient */}
      <linearGradient id="mcFlameOuter" x1="18" y1="3" x2="18" y2="23" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="20%" stopColor="#FDE047" />
        <stop offset="55%" stopColor="#F59E0B" />
        <stop offset="85%" stopColor="#EA580C" />
        <stop offset="100%" stopColor="#DC2626" />
      </linearGradient>

      {/* Inner Heart Flame Gradient */}
      <linearGradient id="mcFlameInner" x1="18" y1="9" x2="18" y2="21" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#FEF08A" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>

      {/* Open Book Wings Gradient */}
      <linearGradient id="mcBookWings" x1="6" y1="21" x2="30" y2="31" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="50%" stopColor="#6366F1" />
        <stop offset="100%" stopColor="#818CF8" />
      </linearGradient>

      {/* Golden Aura Glow */}
      <filter id="mcFlameGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1" result="glow" />
        <feComposite in="SourceGraphic" in2="glow" operator="over" />
      </filter>
    </defs>

    {/* Radiant Star of Wisdom Sparkle at Peak */}
    <path 
      d="M18 1.5L19 4L21.5 5L19 6L18 8.5L17 6L14.5 5L17 4L18 1.5Z" 
      fill="#FDE047" 
    />
    <circle cx="8.5" cy="8.5" r="1.2" fill="#FDE047" opacity="0.9" />
    <circle cx="27.5" cy="9.5" r="1.2" fill="#FDE047" opacity="0.9" />

    {/* Flame of Knowledge Body */}
    <path 
      d="M18 3.5C15.5 8 12.5 11.5 12.5 16.5C12.5 20.2 15 23 18 23C21 23 23.5 20.2 23.5 16.5C23.5 11.5 20.5 8 18 3.5Z" 
      fill="url(#mcFlameOuter)"
      filter="url(#mcFlameGlow)"
    />

    {/* Inner Core Flame */}
    <path 
      d="M18 9.5C16.8 12.2 15.2 14 15.2 17C15.2 18.8 16.4 20.5 18 20.5C19.6 20.5 20.8 18.8 20.8 17C20.8 14 19.2 12.2 18 9.5Z" 
      fill="url(#mcFlameInner)" 
    />

    {/* Open Book Pages (Base of Learning & Handbook) */}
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

    {/* Center Spine & Brass Lamp Base */}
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
}

interface CollegeChatbotProps {
  onNavigate?: (page: PageId) => void;
}

export const CollegeChatbot: React.FC<CollegeChatbotProps> = ({ onNavigate }) => {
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
        text: "வணக்கம்! 🙏 நான் **மதுரைக் கல்லூரி மாணவர் வழிகாட்டி (Campus Advisor)**.\n\nநமது கல்லூரியின் பெரும்பாலான மாணவர்கள் தமிழ் வழிக் கல்விப் பின்னணியில் இருந்து வருவதால், உங்களுக்கு எளிதில் புரியும் வகையில் முழுமையான தகவல்களைத் **தமிழில்** வழங்குகிறேன்!\n\nநீங்கள் கேட்கக்கூடியவை:\n• **சுயநிதி (SF) தினசரி நேரம்** (காலை 08:45 – 02:15)\n• **அரசு உதவிபெறும் (Aided) நேரம்** (காலை 09:45 – 03:15)\n• **SF கணினி அறிவியல் & வணிகவியல் பாடப்பிரிவுகள்**\n• **கட்டாய 75% வருகைப்பதிவு & அபராத விதிகள்**\n• **CIA அகமதிப்பீட்டு 25 மதிப்பெண்கள்**\n• **பருவத் தேர்வு தேர்ச்சி மதிப்பெண்கள் (UG: 40, PG: 50)**\n\nஉங்களுக்கு என்ன தகவல் வேண்டும்? கீழே உள்ள பட்டன்களை அழுத்தவும் அல்லது தட்டச்சு செய்யவும்!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        category: "வளாக வழிகாட்டி",
        isLanguagePrompt: false,
        suggestedFollowUps: [
          "🕒 SF நேரம் (காலை 8:45)",
          "🕒 Aided நேரம் (காலை 9:45)",
          "💻 SF பாடப்பிரிவுகள்",
          "📊 75% வருகைப்பதிவு விதி",
          "🌐 English-ல் மாற்றவும்"
        ]
      };
    }

    return {
      id: 'welcome-bilingual',
      sender: 'bot',
      text: "Vanakkam & Welcome! 🙏 I am **The Madura College Campus Advisor**.\n\nMost of our students come from a Tamil medium background. You can chat freely in either **English** or **தமிழ் (Tamil)**!\n\nChoose your preferred language / உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்:",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      category: "Language Selection",
      isLanguagePrompt: true,
      suggestedFollowUps: [
        "🇮🇳 தமிழ் (Tamil Conversation)",
        "🌐 English (Continue in English)",
        "🕒 SF Timings (8:45 AM)",
        "🕒 Aided Timings (9:45 AM)"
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

    // Handle language switch clicks from suggested chips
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
              {/* Bespoke Wisdom Flame & Open Book Emblem (Non-Robotic) */}
              <div className="relative w-8 h-8 flex items-center justify-center">
                <WisdomFlameIcon className="w-8 h-8 drop-shadow-[0_2px_8px_rgba(251,191,36,0.5)] group-hover:scale-110 transition-transform" />
              </div>
              {/* Online Green Glow Dot */}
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
          {/* Header Strip - Prestigious Royal Navy & Golden Medallion */}
          <div className="bg-gradient-to-r from-slate-950 via-[#002147] to-[#0a2e5c] p-3.5 sm:p-4 text-white flex items-center justify-between border-b border-amber-400/30 shadow-md shrink-0">
            <div className="flex items-center space-x-3 min-w-0">
              {/* Golden Medallion Avatar with Wisdom Flame */}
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

            {/* Header Action Buttons & Language Switcher */}
            <div className="flex items-center space-x-1.5">
              {/* 1-Click Language Switcher Pill */}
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

          {/* Quick Shortcuts Horizontal Strip */}
          <div className="bg-slate-50 border-b border-slate-200/80 px-3 py-2 flex items-center space-x-2 overflow-x-auto text-[11px] font-sans shrink-0 scrollbar-none">
            {lang === 'ta' ? (
              <>
                <button
                  onClick={() => handleSend("சுயநிதி (SF) கல்லூரி நேரம் என்ன?")}
                  className="px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 text-amber-900 font-semibold border border-amber-300 hover:border-amber-500 hover:shadow-xs shrink-0 flex items-center space-x-1.5 transition-all"
                >
                  <Clock className="w-3.5 h-3.5 text-amber-700" />
                  <span>🕒 SF நேரம் (காலை 8:45)</span>
                </button>
                <button
                  onClick={() => handleSend("சுயநிதிப் பிரிவு (SF) முழு விவரங்கள்")}
                  className="px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-800 font-semibold border border-indigo-200 hover:border-indigo-400 hover:shadow-xs shrink-0 flex items-center space-x-1.5 transition-all"
                >
                  <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                  <span>💻 SF பாடப்பிரிவுகள்</span>
                </button>
                <button
                  onClick={() => handleSend("அரசு உதவிபெறும் Aided வகுப்பு நேரம் என்ன?")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>🕒 Aided நேரம் (காலை 9:45)</span>
                </button>
                <button
                  onClick={() => handleSend("வருகைப்பதிவு 75% விதிகள் என்ன?")}
                  className="px-3 py-1.5 rounded-full bg-white text-emerald-800 font-semibold border border-emerald-200 hover:border-emerald-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>📊 75% வருகைப்பதிவு</span>
                </button>
                <button
                  onClick={() => handleSend("CIA அகமதிப்பீடு 25 மதிப்பெண் விவரம்")}
                  className="px-3 py-1.5 rounded-full bg-white text-indigo-800 font-semibold border border-indigo-200 hover:border-indigo-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                  <span>📝 CIA 25 மதிப்பெண்</span>
                </button>
                <button
                  onClick={() => handleSend("தேர்ச்சி குறைந்தபட்ச மதிப்பெண்கள் என்ன?")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <span>🎓 தேர்ச்சி மார்க்</span>
                </button>
                <button
                  onClick={() => handleSend("மதுரைக் கல்லூரி 135 ஆண்டு வரலாறு")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <Building2 className="w-3.5 h-3.5 text-slate-600" />
                  <span>🏛️ 1889 வரலாறு</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleSend("What are the timings for Self-Finance (SF)?")}
                  className="px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 text-amber-900 font-semibold border border-amber-300 hover:border-amber-500 hover:shadow-xs shrink-0 flex items-center space-x-1.5 transition-all"
                >
                  <Clock className="w-3.5 h-3.5 text-amber-700" />
                  <span>🕒 SF Timings (8:45 AM)</span>
                </button>
                <button
                  onClick={() => handleSend("Tell me about Self-Financed (SF) stream")}
                  className="px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-800 font-semibold border border-indigo-200 hover:border-indigo-400 hover:shadow-xs shrink-0 flex items-center space-x-1.5 transition-all"
                >
                  <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                  <span>💻 SF Stream Info</span>
                </button>
                <button
                  onClick={() => handleSend("What are the Regular Aided class timings?")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>🕒 Aided Timings (9:45 AM)</span>
                </button>
                <button
                  onClick={() => handleSend("What is the minimum attendance required?")}
                  className="px-3 py-1.5 rounded-full bg-white text-emerald-800 font-semibold border border-emerald-200 hover:border-emerald-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>75% Attendance</span>
                </button>
                <button
                  onClick={() => handleSend("How is CIA internal mark calculated?")}
                  className="px-3 py-1.5 rounded-full bg-white text-indigo-800 font-semibold border border-indigo-200 hover:border-indigo-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                  <span>CIA 25 Marks</span>
                </button>
                <button
                  onClick={() => handleSend("What are the penalties for exam malpractice?")}
                  className="px-3 py-1.5 rounded-full bg-white text-rose-700 font-semibold border border-rose-200 hover:border-rose-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                  <span>Exam Rules</span>
                </button>
                <button
                  onClick={() => handleSend("Who are the top placement recruiters?")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <Briefcase className="w-3.5 h-3.5 text-slate-600" />
                  <span>Placements</span>
                </button>
                <button
                  onClick={() => handleSend("Tell me about the history of the college")}
                  className="px-3 py-1.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-slate-400 shrink-0 flex items-center space-x-1.5 transition-all shadow-2xs"
                >
                  <Building2 className="w-3.5 h-3.5 text-slate-600" />
                  <span>1889 History</span>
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
                {/* Bubble Container */}
                <div 
                  className={`max-w-[92%] sm:max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-[#002147] to-[#0a2e5c] text-white rounded-tr-xs shadow-md font-medium border border-blue-900'
                      : 'bg-white text-slate-800 rounded-tl-xs border border-slate-200/90 shadow-sm'
                  }`}
                >
                  {/* Category Pill for Advisor */}
                  {msg.sender === 'bot' && (
                    <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-1.5">
                      <div className="flex items-center space-x-1.5">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        <span className="text-[10px] font-sans font-bold text-amber-800 tracking-wide uppercase">
                          {msg.category || (lang === 'ta' ? "மதுரைக் கல்லூரி மாணவர் வழிகாட்டி" : "The Madura College Advisor")}
                        </span>
                      </div>
                      {/* Action buttons (Copy & Speak) */}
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

                  {/* Render content cleanly with Markdown styles */}
                  <div className="whitespace-pre-wrap font-sans space-y-1.5 text-slate-700">
                    {msg.text.split('\n').map((line, lIdx) => {
                      if (line.startsWith('**') && line.endsWith('**')) {
                        return (
                          <p key={lIdx} className="font-bold text-slate-900 mt-1">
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
                              return <strong key={pIdx} className="font-bold text-slate-900">{p.slice(2, -2)}</strong>;
                            }
                            return p;
                          })}
                        </p>
                      );
                    })}
                  </div>

                  {/* Dynamic Follow-Up Chips / Language Selection Buttons */}
                  {msg.sender === 'bot' && msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap gap-1.5">
                      <span className="w-full text-[10px] font-semibold text-slate-400 flex items-center space-x-1 mb-0.5">
                        <HelpCircle className="w-2.5 h-2.5" />
                        <span>
                          {msg.isLanguagePrompt 
                            ? (lang === 'ta' ? "மொழியைத் தேர்ந்தெடுக்கவும்:" : "Select your conversation language:") 
                            : (lang === 'ta' ? "தொடர்புடைய கேள்விகள்:" : "Suggested Follow-Ups:")}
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
                  {lang === 'ta' ? "பதிலைத் தேடுகிறது..." : "Campus Advisor is searching..."}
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
                          ? "SF நேரம், பாடங்கள், வருகைப்பதிவு குறித்து கேளுங்கள்..." 
                          : "Ask in English or தமிழில் கேளுங்கள் (SF timings, courses)...")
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
                  ? <>அனுப்ப <strong>Enter</strong> அழுத்தவும் • முயற்சி செய்க: <em>"SF நேரம்"</em> அல்லது <em>"சுயநிதி"</em></>
                  : <>Press <strong>Enter</strong> to send • Try: <em>"time for self finance"</em> or <em>"தமிழ்"</em></>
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