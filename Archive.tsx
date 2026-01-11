
import React from 'react';
import { Link } from 'react-router-dom';
import { poems } from '../data/poems';

const Archive: React.FC = () => {
  const poemsByYear = poems.reduce((acc, poem) => {
    const year = poem.year;
    if (!acc[year]) acc[year] = [];
    acc[year].push(poem);
    return acc;
  }, {} as Record<number, typeof poems>);

  const sortedYears = Object.keys(poemsByYear).map(Number).sort((a, b) => b - a);

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 md:py-24 animate-in fade-in duration-700 bg-poetic-paper min-h-screen">
      <header className="mb-16 md:mb-24 text-center">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 text-poetic-ink">কাব্য মহাফেজখানা</h1>
        <div className="w-16 md:w-20 h-1.5 bg-poetic-clay mx-auto mb-6"></div>
        <p className="text-poetic-stone font-bold uppercase tracking-widest text-xs">লেখালেখির দিনলিপি ও বছরভিত্তিক সংগ্রহ</p>
      </header>

      <div className="space-y-20">
        {sortedYears.map(year => (
          <section key={year} className="relative pl-8 md:pl-16 border-l-2 border-poetic-clay/10">
            <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-poetic-clay border-4 border-poetic-paper shadow-md"></div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-poetic-ink mb-10 leading-none">{year}</h2>
            <div className="grid gap-4 md:gap-6">
              {poemsByYear[year].map(poem => (
                <Link 
                  key={poem.id} 
                  to={`/poems/${poem.slug}`}
                  className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-white border border-poetic-clay/5 hover:border-poetic-clay/20 rounded-sm transition-all shadow-sm hover:shadow-md"
                >
                  <div className="space-y-2 mb-3 md:mb-0">
                    <h3 className="text-xl font-serif font-bold text-poetic-ink group-hover:text-poetic-clay transition-colors">{poem.title}</h3>
                    <p className="text-[10px] font-black text-poetic-stone uppercase tracking-[0.2em]">{poem.category}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-bold text-poetic-stone opacity-60 uppercase">{poem.date}</span>
                    <span className="text-xl text-poetic-clay opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 hidden md:inline">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-24 p-10 md:p-16 text-center bg-poetic-ink text-poetic-paper rounded-sm shadow-2xl">
         <h3 className="text-3xl font-serif font-bold mb-6">যাত্রার শুরু...</h3>
         <p className="text-poetic-paper/60 font-bold text-lg leading-relaxed max-w-xl mx-auto">কবিতার এই সফর অনন্ত। প্রতিটি বছর নতুন শব্দ আর অনুভূতির সাক্ষী হয়ে থাকে। আমাদের কলম চলবে জীবনের শেষ পঙ্ক্তি পর্যন্ত।</p>
      </div>
    </div>
  );
};

export default Archive;
