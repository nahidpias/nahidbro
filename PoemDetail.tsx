
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { poems } from '../data/poems';
import { ICONS } from '../constants';

const PoemDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const poem = poems.find(p => p.slug === slug);

  const [fontSize, setFontSize] = useState(20);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [lineHeight, setLineHeight] = useState(2.0);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!poem) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-poetic-paper">
        <h2 className="text-2xl font-serif mb-6 font-bold">কবিতাটি খুঁজে পাওয়া যায়নি।</h2>
        <Link to="/poems" className="text-poetic-clay font-bold border-b-2 border-poetic-clay pb-1">সব কবিতায় ফিরে যান</Link>
      </div>
    );
  }

  const handleCopy = () => {
    const textToCopy = `${poem.title}\n---\n${poem.content}\n---\nউৎস: নাহিদ আল আসাদ পিয়াসের ওয়েবসাইট\n© সর্বস্বত্ব সংরক্ষিত`;
    navigator.clipboard.writeText(textToCopy);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className={`min-h-screen transition-colors duration-700 ${isDarkMode ? 'bg-zinc-950 text-zinc-300' : 'bg-poetic-paper text-poetic-ink'}`}>
      {/* Reader Controls Bar */}
      <div className={`sticky top-0 z-50 border-b p-4 flex justify-between items-center ${isDarkMode ? 'bg-zinc-950/95 border-zinc-800' : 'bg-poetic-paper/95 border-poetic-clay/10'} backdrop-blur-md`}>
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-black/5 rounded-full flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
           <span>←</span> <span className="hidden sm:inline">ফিরে যান</span>
        </button>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-1">
            <button onClick={() => setFontSize(prev => Math.max(16, prev - 2))} className="w-8 h-8 flex items-center justify-center border border-poetic-clay/10 rounded-sm hover:bg-poetic-clay hover:text-white transition-colors text-xs font-bold">অ-</button>
            <button onClick={() => setFontSize(prev => Math.min(36, prev + 2))} className="w-8 h-8 flex items-center justify-center border border-poetic-clay/10 rounded-sm hover:bg-poetic-clay hover:text-white transition-colors text-xs font-bold">অ+</button>
          </div>
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 hover:bg-black/5 rounded-sm transition-colors">
            {isDarkMode ? ICONS.SUN : ICONS.MOON}
          </button>
          <button onClick={handleCopy} className="p-2 hover:bg-black/5 rounded-sm relative transition-colors">
            {ICONS.COPY}
            {copySuccess && <span className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-[10px] bg-poetic-clay text-white px-3 py-1.5 rounded-sm font-bold whitespace-nowrap shadow-lg">কপি হয়েছে!</span>}
          </button>
        </div>
      </div>

      <article className="max-w-3xl mx-auto px-6 py-16 md:py-32 animate-in fade-in slide-in-from-bottom duration-1000">
        <header className="mb-16 md:mb-24 text-center space-y-6">
          <span className={`text-[10px] font-black tracking-[0.4em] uppercase block ${isDarkMode ? 'text-zinc-500' : 'text-poetic-clay'}`}>
            {poem.category}
          </span>
          <h1 className="text-3xl md:text-6xl font-serif font-bold mb-4 leading-tight">{poem.title}</h1>
          <div className="w-12 h-1 bg-poetic-clay mx-auto mb-6"></div>
          <p className="text-lg md:text-xl font-serif font-bold tracking-wide">নাহিদ আল আসাদ পিয়াস</p>
        </header>

        <div 
          className="font-serif whitespace-pre-line text-center transition-all duration-300 poem-text font-bold"
          style={{ fontSize: `${fontSize}px`, lineHeight: lineHeight }}
        >
          {poem.content}
        </div>

        <footer className={`mt-24 md:mt-32 pt-16 border-t ${isDarkMode ? 'border-zinc-800' : 'border-poetic-clay/10'} text-center`}>
          <p className="text-xs font-black opacity-60 mb-12 uppercase tracking-[0.3em]">
            রচনাকাল: <span className="text-poetic-clay">{poem.date}</span>
          </p>
          <div className={`p-8 md:p-12 rounded-sm border ${isDarkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-poetic-clay/10'} shadow-inner`}>
             <p className="text-[10px] uppercase tracking-[0.4em] mb-6 font-black text-poetic-clay">আইনি ঘোষণা</p>
             <p className="text-sm leading-loose max-w-lg mx-auto font-sans font-semibold">
                এই কবিতার প্রতিটি শব্দ <span className="font-black text-poetic-ink">নাহিদ আল আসাদ পিয়াসের</span> মেধা ও সৃষ্টির অংশ। অনুমতি ব্যতিরেকে কোনো ধরনের বাণিজ্যিক প্রচার বা মুদ্রণ শাস্তিযোগ্য অপরাধ। তবে সাহিত্যিক চর্চায় কবির নামসহ উদ্ধৃতি গ্রহণে কোনো বাধা নেই।
             </p>
          </div>
        </footer>
      </article>

      <div className="max-w-3xl mx-auto px-6 pb-24 md:pb-32 flex justify-between items-center border-t border-poetic-clay/5 pt-10">
         <Link to="/poems" className="font-black text-poetic-clay text-sm hover:underline">← সকল কবিতা</Link>
         <button onClick={() => window.print()} className="text-poetic-stone hover:text-poetic-clay text-[10px] font-black uppercase tracking-[0.2em]">সংরক্ষণ করুন (PDF)</button>
      </div>
    </div>
  );
};

export default PoemDetail;
