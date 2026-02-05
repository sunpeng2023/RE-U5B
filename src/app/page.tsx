'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft, ChevronRight, Info, Users, MessageCircle, Volume2, 
  MapPin, Coffee, Utensils, Globe, ArrowLeft, Lightbulb, Sparkles, Star,
  CheckCircle, Search, Activity, HeartPulse, GraduationCap, ShieldCheck
} from 'lucide-react';

// --- SLIDE INTERFACE ---
interface Slide {
  id: number;
  bg: string;
  layout: string;
  steps: number;
  title?: string;
  subtitle?: string;
  footer?: string;
  header?: string;
  subHeader?: string;
  questions?: (string | { q: string; link?: number; icon?: React.ReactNode })[];
  facts?: { label: string; text: string }[];
  task?: string;
  prompts?: string[];
  icon?: React.ReactNode;
  question?: string;
  answer?: string;
  highlights?: string[];
  vocab?: { word: string; def: string }[];
  vocabList?: { icon: string; zh: string; en: string }[];
  wordBank?: string[];
  instruction?: string;
  points?: { title: string; text: string; icon: React.ReactNode }[];
  closing?: string;
  scenarios?: { q: string; keywords: string[]; icon: React.ReactNode; possibleAnswer?: string }[];
  returnTo?: number;
  colorTheme?: 'terracotta' | 'indigo' | 'parchment' | 'teal' | 'amber' | 'emerald';
  audio?: string;
}

const getThemeColors = (slide: Slide) => {
  const themes = {
    terracotta: { primary: 'text-orange-600', bg: 'bg-orange-700', border: 'border-orange-700/30', gradient: 'from-orange-600 to-red-800', highlight: 'bg-orange-600/10' },
    indigo: { primary: 'text-indigo-600', bg: 'bg-indigo-700', border: 'border-indigo-700/30', gradient: 'from-indigo-600 to-blue-900', highlight: 'bg-indigo-600/10' },
    parchment: { primary: 'text-stone-800', bg: 'bg-stone-200', border: 'border-stone-300', gradient: 'from-stone-100 to-stone-300', highlight: 'bg-stone-500/5' },
    teal: { primary: 'text-teal-600', bg: 'bg-teal-700', border: 'border-teal-700/30', gradient: 'from-teal-600 to-emerald-800', highlight: 'bg-teal-600/10' },
    amber: { primary: 'text-amber-600', bg: 'bg-amber-700', border: 'border-amber-700/30', gradient: 'from-amber-500 to-orange-700', highlight: 'bg-amber-600/10' },
    emerald: { primary: 'text-emerald-600', bg: 'bg-emerald-700', border: 'border-emerald-700/30', gradient: 'from-emerald-500 to-teal-700', highlight: 'bg-emerald-600/10' }
  };
  return themes[slide.colorTheme || 'parchment'];
};

const slides: Slide[] = [
  // --- PART 1: PRE-READING ---
  { id: 1, bg: '/images/slide1.png', title: 'A TASTE OF TWO CITIES', subtitle: 'A Journey of Flavor between Brazil and Japan', footer: 'Pre-reading Module', layout: 'title', steps: 3, colorTheme: 'terracotta' },
  { id: 2, bg: '/images/slide2.png', header: 'Think and Share', questions: [{ q: 'What is your favorite international dish (like sushi, pizza, or pasta)? What do you like about it?', link: 2 }, { q: 'If you moved to a different country, which food from your hometown would you miss the most?', link: 3 }], layout: 'questions', steps: 3, colorTheme: 'indigo' },
  { id: 3, bg: '/images/slide3.png', header: 'World of Flavors', subHeader: 'Background Knowledge', facts: [{ label: 'Global Taste', text: 'International food is everywhere! For example, Japanese food is now a huge part of daily life in Brazil.' }, { label: 'Huge Community', text: 'Brazil has the largest Japanese population outside of Japan, with over 1.5 million people sharing their culture.' }], layout: 'history', steps: 4, returnTo: 1, colorTheme: 'terracotta' },
  { id: 4, bg: '/images/slide4.png', header: 'A Taste of Home', subHeader: 'Cultural Identity', facts: [{ label: 'A Strong Link', text: 'When people move far away, food is the strongest link to their family and happy memories.' }, { label: 'Comfort Food', text: 'Traditional recipes like ramen or feijoada help people feel "at home" even in a completely new country.' }], layout: 'history', steps: 4, returnTo: 1, colorTheme: 'indigo' },
  { id: 5, bg: '/images/slide5.png', header: 'Look and Predict', task: 'Look at the title and the images of São Paulo and Hamamatsu. Discuss with a partner:', prompts: ['What "two cities" do you think the article will focus on?', 'What specific types of food might be mentioned in the story?'], layout: 'predict', steps: 3, colorTheme: 'terracotta' },
  
  // --- NEW: FULL TEXT AUDIO SLIDE (After Slide 5) ---
  { id: 6, bg: '/images/slide5.png', header: 'Listen to the Full Text', icon: <Volume2 className="text-indigo-600" />, question: 'Pay attention to the pronunciation and rhythm.', answer: 'Follow the text in your book as you listen to the complete article.', audio: '/article.wav', layout: 'qa', steps: 3, colorTheme: 'indigo' },

  // --- PART 2: WHILE-READING ---
  { id: 7, bg: '/images/slide6.png', header: 'Understanding the Text', icon: <Globe />, question: 'How long has this unique food connection existed between the two countries?', answer: 'The popularity of each country\'s food in the other is not new; the answer to this question dates back to the early 20th century.', highlights: ['dates back to'], vocab: [{ word: 'date back to', def: 'to have been made or begun at a particular time in the past.' }], layout: 'qa', steps: 4, colorTheme: 'terracotta' },
  { id: 8, bg: '/images/slide7.png', header: 'Fun Fact #1', icon: <Lightbulb />, question: 'Did you know about the Japanese population in Brazil?', answer: 'Brazil is home to the largest Japanese community outside of Japan, with over 1.5 million people of Japanese descent living there today.', layout: 'qa', steps: 3, colorTheme: 'amber' },
  { id: 9, bg: '/images/slide8.png', header: 'The Early Immigrants', icon: <MapPin />, question: 'Why did Japanese people move to Brazil in 1908?', answer: 'In 1908, people from Japan began moving to Brazil to work on coffee plantations. Many of these Japanese immigrants settled in São Paulo.', highlights: ['plantations', 'immigrants'], vocab: [{ word: 'plantation', def: 'a large farm where crops such as coffee or tea are grown.' }, { word: 'immigrant', def: 'a person who comes to live permanently in a foreign country.' }], layout: 'qa', steps: 4, colorTheme: 'indigo' },
  { id: 10, bg: '/images/slide9.png', header: 'Settling in a New Land', icon: <Utensils />, question: 'Where did they live and how did they keep their culture?', answer: 'They moved to a neighborhood called Liberdade and settled there. Like many immigrants, they prepared traditional foods from their home country.', highlights: ['settle', 'traditional'], vocab: [{ word: 'settle', def: 'to go and live permanently in a new place.' }, { word: 'traditional', def: 'following ideas or methods that have existed for a long time.' }], layout: 'qa', steps: 4, colorTheme: 'terracotta' },
  { id: 11, bg: '/images/slide10.png', header: 'A Growing Community', icon: <Users />, question: 'How has the Liberdade neighborhood changed over the years?', answer: 'Over time, the nikkei opened many Japanese markets and restaurants in the Liberdade district, creating one of the largest Japanese communities.', highlights: ['over time', 'district', 'community'], vocab: [{ word: 'over time', def: 'gradually or as time passes.' }, { word: 'district', def: 'a particular area of a city or country.' }, { word: 'community', def: 'a group of people living in the same place.' }], layout: 'qa', steps: 4, colorTheme: 'indigo' },
  { id: 12, bg: '/images/slide11.png', header: 'Fun Fact #2', icon: <Sparkles />, question: 'Have you tried Brazilian-style sushi?', answer: 'In Brazil, you might find "Hot Rolls" — deep-fried sushi with cream cheese, or even sushi topped with mango and guava paste!', layout: 'qa', steps: 3, colorTheme: 'amber' },
  { id: 13, bg: '/images/slide12.png', header: 'The Weekend Market', icon: <Star />, question: 'What happens in Liberdade every weekend?', answer: 'Each weekend, there is a large street market where sellers sell traditional Japanese goods and foods. The event is popular with both city residents and tourists.', highlights: ['goods', 'event', 'resident'], vocab: [{ word: 'goods', def: 'things that are produced to be sold.' }, { word: 'event', def: 'a planned public or social occasion.' }, { word: 'resident', def: 'a person who lives in a particular place.' }], layout: 'qa', steps: 4, colorTheme: 'terracotta' },
  { id: 14, bg: '/images/slide13.png', header: 'The Reverse Migration', icon: <MapPin />, question: 'What happened three generations later in the 1980s?', answer: 'In the 1980s—three generations after the first nikkei settled in Brazil—a reverse migration began as Japanese-Brazilians moved back to Japan.', highlights: ['generation'], vocab: [{ word: 'generation', def: 'all of the people born and living at about the same time.' }], layout: 'qa', steps: 4, colorTheme: 'indigo' },
  { id: 15, bg: '/images/slide14.png', header: 'Brazilian Hamamatsu', icon: <Globe />, question: 'Where did they settle in Japan?', answer: 'Many settled in Hamamatsu, a city on the east coast of Japan. Today, there is still a large Brazilian population in the city.', highlights: ['coast', 'population'], vocab: [{ word: 'coast', def: 'the part of the land adjoining or near the sea.' }, { word: 'population', def: 'all the inhabitants of a particular town or area.' }], layout: 'qa', steps: 4, colorTheme: 'teal' },
  { id: 16, bg: '/images/slide15.png', header: 'Fun Fact #3', icon: <Sparkles />, question: 'Does Japan celebrate Brazilian culture?', answer: 'Hamamatsu holds a large Samba Festival every year, where thousands of people dance in the streets, celebrating Brazilian-Japanese culture.', layout: 'qa', steps: 3, colorTheme: 'amber' },
  { id: 17, bg: '/images/slide16.png', header: 'A Worthwhile Journey', icon: <Utensils />, question: 'Is it worth visiting these two cities for food lovers?', answer: 'Whether traveling through Brazil or Japan, it\'s worth visiting these two cities to experience the tastes and cultures of their unique immigrant communities.', highlights: ['whether... or...', "it's worth doing"], vocab: [{ word: 'whether... or...', def: 'used to express a choice between two possibilities.' }, { word: "it's worth doing", def: 'used to say that something is interesting or useful to do.' }], layout: 'qa', steps: 4, colorTheme: 'terracotta' },

  // --- PART 3: POST-READING ---
  { id: 18, bg: '/images/slide17.png', header: 'Vocabulary Review I', vocabList: [{ icon: '📅', zh: '追溯到', en: 'date back to' }, { icon: '🌱', zh: '种植园', en: 'plantation' }, { icon: '🚢', zh: '移民', en: 'immigrant' }, { icon: '🏠', zh: '定居', en: 'settle' }, { icon: '🏺', zh: '传统的', en: 'traditional' }, { icon: '⏳', zh: '随着时间推移', en: 'over time' }, { icon: '📍', zh: '区域', en: 'district' }, { icon: '🤝', zh: '社区', en: 'community' }], layout: 'vocabCheck', steps: 9, colorTheme: 'emerald' },
  { id: 19, bg: '/images/slide18.png', header: 'Vocabulary Review II', vocabList: [{ icon: '📦', zh: '货物', en: 'goods' }, { icon: '🎊', zh: '活动', en: 'event' }, { icon: '🏘️', zh: '居民', en: 'resident' }, { icon: '👪', zh: '一代人', en: 'generation' }, { icon: '🌊', zh: '海岸', en: 'coast' }, { icon: '👥', zh: '人口', en: 'population' }, { icon: '🌓', zh: '无论', en: 'whether... or...' }, { icon: '💎', zh: '值得', en: "it's worth doing" }], layout: 'vocabCheck', steps: 9, colorTheme: 'emerald' },
  { id: 20, bg: '/images/slide19.png', header: 'Practice: Cultural Fusion', instruction: 'Fill in the blanks using the correct form of the words from the box.', wordBank: ['settle', 'immigrant', 'traditional', 'over time', 'generation', 'population', 'district', 'worth'], layout: 'fillBlanks', steps: 9, colorTheme: 'emerald' },
  { id: 21, bg: '/images/slide20.png', header: 'Scenario 1: Nostalgia', scenarios: [{ q: 'In São Paulo, an elderly Japanese man is missing his hometown food. What can he find in Liberdade?', keywords: ['traditional', 'district'], icon: <Coffee />, possibleAnswer: 'He can go to the Liberdade district to find many traditional Japanese restaurants and shops.' }], layout: 'scenario', steps: 3, colorTheme: 'terracotta' },
  { id: 22, bg: '/images/slide21.png', header: 'Scenario 2: Sharing Culture', scenarios: [{ q: 'At a factory in Hamamatsu, Brazilian workers want to share their food with Japanese colleagues.', keywords: ['community', 'event'], icon: <Users />, possibleAnswer: 'They can organize a community event to share Brazilian feijoada with their colleagues.' }], layout: 'scenario', steps: 3, colorTheme: 'indigo' },
  { id: 23, bg: '/images/slide22.png', header: 'Scenario 3: Travel Tips', scenarios: [{ q: 'A friend is traveling to Japan and loves international food. What do you suggest?', keywords: ['coast', 'worth visiting'], icon: <Globe />, possibleAnswer: 'I suggest visiting Hamamatsu on the east coast. It\'s definitely worth visiting for its unique Brazilian food.' }], layout: 'scenario', steps: 3, colorTheme: 'teal' },
  { id: 24, bg: '/images/slide23.png', header: 'Follow-up Discussion', icon: <MessageCircle />, questions: [{ q: 'What do you think is the most important role of food in cultural exchange?', icon: <GraduationCap /> }, { q: 'Do you know any other countries with similar food fusions?', icon: <Globe /> }], layout: 'discussion', steps: 3, colorTheme: 'parchment' },
  { id: 25, bg: '/images/slide24.png', header: 'Summary: A Tasty Bridge', points: [{ title: 'History', text: 'A deep connection dating back to the early 20th century.', icon: <CheckCircle /> }, { title: 'Culture', text: 'Immigrants preserving their identity through traditional food.', icon: <Search /> }, { title: 'Fusion', text: 'Unique communities thriving in both Brazil and Japan.', icon: <Activity /> }], closing: 'Food is more than fuel; it\'s a bridge between nations.', layout: 'summary', steps: 5, colorTheme: 'terracotta' }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (slides[currentSlide].audio && currentStep === 1) {
      if (audioRef.current) {
        audioRef.current.src = slides[currentSlide].audio!;
        audioRef.current.play().catch(e => console.log('Audio play failed:', e));
      }
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [currentSlide, currentStep]);

  const nextAction = useCallback(() => {
    const slide = slides[currentSlide];
    if (currentStep < slide.steps) {
      setCurrentStep(prev => prev + 1);
    } else if (currentSlide < slides.length - 1) {
      let nextIndex = currentSlide + 1;
      if (currentSlide === 1) nextIndex = 4;
      setCurrentSlide(nextIndex);
      setCurrentStep(0);
    }
  }, [currentSlide, currentStep]);

  const prevAction = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    } else if (currentSlide > 0) {
      let prevIndex = currentSlide - 1;
      if (currentSlide === 4) prevIndex = 1;
      setCurrentSlide(prevIndex);
      setCurrentStep(slides[prevIndex].steps);
    }
  }, [currentSlide, currentStep]);

  const goToSlide = (index: number) => { setCurrentSlide(index); setCurrentStep(0); };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextAction();
      if (e.key === 'ArrowLeft') prevAction();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextAction, prevAction]);

  const slide = slides[currentSlide];
  const theme = getThemeColors(slide);

  const highlightText = (text: string, words: string[] | undefined) => {
    if (!words) return text;
    let result = text;
    [...words].sort((a,b)=>b.length-a.length).forEach(w => {
      result = result.replace(new RegExp(`\\b${w}\\b`, 'gi'), (m) => `<span class="${theme.primary} font-black underline decoration-4 underline-offset-4">${m}</span>`);
    });
    return <span dangerouslySetInnerHTML={{ __html: result }} />;
  };

  return (
    <main className={`relative w-screen h-screen overflow-hidden bg-[#0a0a0c] text-stone-900 font-sans cursor-pointer`} onClick={nextAction}>
      <audio ref={audioRef} className="hidden" />
      <AnimatePresence mode="wait">
        <motion.div key={currentSlide} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="absolute inset-0 w-full h-full flex flex-col items-center justify-center">
          <motion.img key={slide.bg} src={slide.bg} className="absolute inset-0 w-full h-full object-cover" initial={{ scale: 1.05 }} animate={{ scale: 1 }} transition={{ duration: 1.2 }} />
          <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]" />
          
          <div className="container mx-auto px-12 h-full flex flex-col justify-center items-center relative z-10">
            {slide.layout === 'title' && currentStep >= 1 && (
              <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="p-16 bg-white/40 backdrop-blur-2xl border border-white/30 rounded-3xl shadow-2xl max-w-5xl text-center">
                <h1 className="text-7xl md:text-9xl font-serif font-black mb-8 uppercase tracking-tighter text-stone-900">{slide.title}</h1>
                {currentStep >= 2 && <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} className={`h-1.5 w-32 ${theme.bg} mx-auto mb-10`} />}
                {currentStep >= 2 && <p className={`text-2xl md:text-3xl font-medium italic ${theme.primary}`}>{slide.subtitle}</p>}
                {currentStep >= 3 && <div className="mt-12 inline-flex items-center gap-2 px-6 py-2 bg-black/5 rounded-full text-xs font-bold tracking-widest text-stone-600 uppercase"><Info size={14}/> {slide.footer}</div>}
              </motion.div>
            )}

            {slide.layout === 'questions' && currentStep >= 1 && (
              <div className="max-w-4xl w-full text-left">
                <h2 className="text-6xl font-serif font-black mb-16 flex items-center gap-6"><Users className={theme.primary} size={48} /> {slide.header}</h2>
                <div className="space-y-6">
                  {slide.questions?.map((q, i) => currentStep >= i + 2 && (
                    <motion.div key={i} initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} onClick={(e) => { e.stopPropagation(); if (typeof q !== 'string') goToSlide(q.link!); }} className="p-10 bg-white/90 rounded-xl border border-stone-200 shadow-xl cursor-pointer hover:shadow-2xl transition-all font-serif italic text-3xl leading-relaxed">"{typeof q === 'string' ? q : q.q}"</motion.div>
                  ))}
                </div>
              </div>
            )}

            {slide.layout === 'qa' && currentStep >= 1 && (
              <div className="max-w-5xl w-full text-left">
                <h2 className="text-5xl md:text-7xl font-serif font-black mb-12 flex items-center gap-6"><div className="p-4 bg-white/50 rounded-2xl border border-stone-200 shadow-md">{slide.icon}</div> {slide.header}</h2>
                <div className="space-y-8">
                  {currentStep >= 2 && <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-10 bg-white/80 backdrop-blur-3xl rounded-2xl border border-stone-200 shadow-xl text-4xl font-serif leading-tight text-stone-900">{slide.question}</motion.div>}
                  {currentStep >= 3 && <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-10 bg-white/80 backdrop-blur-md rounded-2xl border border-stone-200 shadow-xl text-3xl font-medium text-stone-800 leading-relaxed">{highlightText(slide.answer!, slide.highlights)}</motion.div>}
                  {currentStep >= 4 && slide.vocab && (
                    <div className="p-8 bg-white/70 backdrop-blur-2xl rounded-2xl border border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-8 shadow-lg">
                      {slide.vocab.map((v, i) => <div key={i} className="flex flex-col"><span className={`${theme.primary} font-serif font-black text-3xl mb-1`}>{v.word}</span><p className="text-stone-600 text-xl italic">{v.def}</p></div>)}
                    </div>
                  )}
                </div>
              </div>
            )}

            {slide.layout === 'predict' && currentStep >= 1 && (
              <div className="max-w-5xl w-full text-left">
                <h2 className="text-7xl md:text-9xl font-serif font-black mb-16 uppercase tracking-tighter text-stone-900">{slide.header}</h2>
                <div className="grid md:grid-cols-2 gap-12">
                   {currentStep >= 2 && <div className="p-12 bg-white/80 rounded-2xl border border-stone-200 shadow-2xl italic text-4xl text-stone-800 leading-snug">{slide.task}</div>}
                   {currentStep >= 3 && (
                     <ul className="space-y-6">
                        {slide.prompts?.map((p, i) => (
                          <li key={i} className="flex items-center gap-6 p-6 bg-white/60 rounded-2xl shadow-lg border border-stone-100">
                             <span className={`w-12 h-12 rounded-full ${theme.bg} text-white flex items-center justify-center font-black text-2xl`}>{i+1}</span>
                             <p className="text-2xl font-medium text-stone-700">{p}</p>
                          </li>
                        ))}
                     </ul>
                   )}
                </div>
              </div>
            )}

            {slide.layout === 'vocabCheck' && currentStep >= 1 && (
              <div className="max-w-6xl w-full">
                <h2 className={`text-6xl font-serif font-black mb-16 tracking-tighter ${theme.primary}`}>{slide.header}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  {slide.vocabList?.map((item, i) => (
                    <div key={i} className="flex items-center gap-6 p-6 bg-white/80 rounded-xl border border-stone-200 shadow-lg">
                      <span className="text-4xl">{item.icon}</span>
                      <div className="flex-1 flex justify-between items-center pr-4 border-l border-stone-200 pl-6">
                        <span className="text-2xl text-stone-800 font-bold">{item.zh}</span>
                        {currentStep >= i + 2 && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className={`text-3xl font-serif font-black ${theme.primary}`}>{item.en}</motion.span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {slide.layout === 'fillBlanks' && (
              <div className="max-w-6xl w-full text-left bg-white/80 p-12 rounded-xl shadow-2xl overflow-y-auto max-h-[90vh]">
                <h2 className="text-5xl font-serif font-black mb-6">{slide.header}</h2>
                <div className="flex flex-wrap gap-3 mb-8 bg-stone-100 p-6 rounded-lg">{slide.wordBank?.map((w, i) => <span key={i} className={`px-4 py-2 bg-white border border-stone-300 rounded-lg ${theme.primary} font-black text-xl`}>{w}</span>)}</div>
                <p className="text-3xl font-serif leading-relaxed text-stone-800">
                  São Paulo is home to many Japanese (1) <span className={`border-b-4 mx-2 px-3 transition-all ${currentStep >= 2 ? `text-orange-600 font-black` : 'text-transparent'}`}>immigrants</span>. They (2) <span className={`border-b-4 mx-2 px-3 transition-all ${currentStep >= 3 ? `text-orange-600 font-black` : 'text-transparent'}`}>settled</span> in the Liberdade (3) <span className={`border-b-4 mx-2 px-3 transition-all ${currentStep >= 4 ? `text-orange-700 font-black` : 'text-transparent'}`}>district</span>. (4) <span className={`border-b-4 mx-2 px-3 transition-all ${currentStep >= 5 ? `text-orange-700 font-black` : 'text-transparent'}`}>Over time</span>, their (5) <span className={`border-b-4 mx-2 px-3 transition-all ${currentStep >= 6 ? `text-orange-700 font-black` : 'text-transparent'}`}>traditional</span> food became popular. Three (6) <span className={`border-b-4 mx-2 px-3 transition-all ${currentStep >= 7 ? `text-orange-700 font-black` : 'text-transparent'}`}>generations</span> later, many moved to Japan, increasing the Brazilian (7) <span className={`border-b-4 px-2 transition-all ${currentStep >= 8 ? `text-orange-700 font-black` : 'text-transparent'}`}>population</span> there. These cities are truly (8) <span className={`border-b-4 px-2 transition-all ${currentStep >= 9 ? `text-orange-700 font-black` : 'text-transparent'}`}>worth</span> visiting.
                </p>
              </div>
            )}

            {slide.layout === 'scenario' && currentStep >= 1 && (
              <div className="max-w-5xl w-full text-left space-y-8 bg-white/80 p-10 rounded-xl shadow-xl">
                 <h2 className={`text-6xl font-serif font-black ${theme.primary}`}>{slide.header}</h2>
                 <div className="p-8 bg-white/90 rounded-xl shadow-md flex gap-6 items-start">
                   <div className="p-4 bg-white/40 rounded-lg">{slide.scenarios![0].icon}</div>
                   <p className="text-3xl font-serif leading-tight">{slide.scenarios![0].q}</p>
                 </div>
                 {currentStep >= 2 && <div className="p-6 bg-stone-900/5 rounded-xl flex gap-6 items-center">
                   <span className="font-black uppercase text-orange-700 text-xl tracking-widest">Keywords:</span>
                   {slide.scenarios![0].keywords.map((k, i) => <span key={i} className="px-6 py-3 bg-white rounded-lg shadow-sm font-black text-2xl">{k}</span>)}
                 </div>}
                 {currentStep >= 3 && <div className="p-10 bg-white/90 rounded-xl border-l-8 border-orange-700 shadow-2xl italic text-3xl font-serif leading-relaxed">
                   {highlightText(slide.scenarios![0].possibleAnswer!, slide.scenarios![0].keywords)}
                 </div>}
              </div>
            )}

            {slide.layout === 'history' && (
              <div className="max-w-5xl w-full text-left bg-white/90 p-12 rounded-xl shadow-2xl">
                <div className="flex justify-between items-end mb-16">
                  <div><span className={`${theme.primary} font-bold tracking-[0.3em] uppercase text-sm mb-3 block`}>{slide.subHeader}</span><h2 className="text-6xl md:text-8xl font-serif font-black tracking-tighter text-stone-900">{slide.header}</h2></div>
                  <button onClick={(e) => { e.stopPropagation(); goToSlide(slide.returnTo!); }} className={`px-8 py-4 bg-white/90 border border-stone-300 rounded-full ${theme.primary} font-black flex items-center gap-3 shadow-xl hover:bg-white transition-all`}><ArrowLeft size={24}/> Back</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {slide.facts?.map((f, i) => currentStep >= i + 2 && (
                     <div key={i} className="p-10 bg-white/90 rounded-2xl border-l-8 border-orange-700 shadow-2xl">
                       <span className="text-xs font-black text-orange-700 uppercase tracking-widest mb-4 block opacity-60">{f.label}</span>
                       <p className="text-3xl font-serif text-stone-800 leading-snug">{f.text}</p>
                     </div>
                   ))}
                </div>
              </div>
            )}

            {slide.layout === 'discussion' && (
              <div className="max-w-5xl w-full text-left bg-white/80 p-12 rounded-xl shadow-xl">
                <h2 className="text-7xl font-serif font-black mb-16">{slide.header}</h2>
                <div className="space-y-8">
                  {slide.questions?.map((q, i) => currentStep >= i + 2 && (
                    <div key={i} className="p-10 bg-white/90 rounded-xl flex gap-8 items-start shadow-xl border border-stone-200">
                      <div className="p-4 bg-white/40 rounded-xl">{typeof q === 'string' ? <MessageCircle /> : q.icon}</div>
                      <p className="text-4xl font-serif font-light leading-tight">{typeof q === 'string' ? q : q.q}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {slide.layout === 'summary' && (
              <div className="max-w-5xl w-full text-left bg-white/80 p-12 rounded-xl shadow-xl">
                <h2 className="text-7xl font-serif font-black mb-16 text-orange-700 uppercase tracking-tighter">Summary</h2>
                <div className="grid gap-6 mb-12">
                  {slide.points?.map((p, i) => currentStep >= i + 2 && (
                    <div key={i} className="flex gap-8 items-center p-8 bg-white/90 rounded-2xl shadow-md border border-stone-200">
                      <div className="p-4 bg-white/40 rounded-xl">{p.icon}</div>
                      <div><h3 className="text-3xl font-black text-orange-700 uppercase mb-1">{p.title}</h3><p className="text-2xl text-stone-600">{p.text}</p></div>
                    </div>
                  ))}
                </div>
                {currentStep >= 5 && <div className="text-center"><p className="text-4xl font-serif font-black italic text-orange-700 px-12 py-6 bg-white border-4 border-orange-700 rounded-full inline-block shadow-2xl">{slide.closing}</p></div>}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-1/4 z-50 px-4 group opacity-40 hover:opacity-100 transition-opacity duration-500">
        <div className="relative h-1 w-full bg-stone-300 rounded-full overflow-hidden backdrop-blur-sm">
          <motion.div className={`absolute top-0 left-0 h-full ${theme.bg}/60`} initial={false} animate={{ width: `${(currentSlide / (slides.length - 1)) * 100}%` }} transition={{ type: "spring", stiffness: 300, damping: 30 }} />
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full flex justify-between px-0">
          {slides.map((_, i) => (
            <button key={i} onClick={(e) => { e.stopPropagation(); goToSlide(i); }} className="w-3 h-3 rounded-full transition-all duration-300 relative group/dot">
              <div className={`absolute inset-0 rounded-full transition-all duration-300 ${i <= currentSlide ? `${theme.bg}/60 scale-75` : 'bg-stone-300 scale-50 group-hover/dot:scale-100'}`} />
            </button>
          ))}
        </div>
      </div>

      <div className="absolute bottom-12 left-12 z-50">
        <button onClick={(e) => { e.stopPropagation(); prevAction(); }} className="group relative p-5 rounded-full bg-white/5 hover:bg-white/80 backdrop-blur-sm border border-stone-200/20 hover:border-stone-200 transition-all hover:scale-110 active:scale-95 shadow-2xl opacity-20 hover:opacity-100">
          <ChevronLeft size={48} className={`relative z-10 text-stone-400 group-hover:${theme.primary} transition-colors`} />
        </button>
      </div>

      <div className="absolute bottom-12 right-12 z-50">
        <button onClick={(e) => { e.stopPropagation(); nextAction(); }} className="group relative p-5 rounded-full bg-white/5 hover:bg-white/80 backdrop-blur-sm border border-stone-200/20 hover:border-stone-200 transition-all hover:scale-110 active:scale-95 shadow-2xl opacity-20 hover:opacity-100">
          <ChevronRight size={48} className={`relative z-10 text-stone-400 group-hover:${theme.primary} transition-colors`} />
        </button>
      </div>

      <div className={`absolute top-8 left-12 flex items-center gap-4 text-xs font-bold tracking-[0.4em] ${theme.primary} uppercase`}>
        <div className={`w-12 h-[1px] ${theme.bg}`}></div>
        A Taste of Two Cities
      </div>
      <div className="absolute top-8 right-12 text-3xl font-serif font-black text-orange-700 italic z-50">
        {String(currentSlide + 1).padStart(2, '0')} <span className="text-stone-300 text-xl mx-1">/</span> {String(slides.length).padStart(2, '0')}
      </div>
    </main>
  );
}
