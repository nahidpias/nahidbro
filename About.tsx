
import React from 'react';
import { POET_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 md:py-24 animate-in fade-in slide-in-from-bottom duration-700 bg-poetic-paper min-h-screen">
      <header className="mb-16 md:mb-20 text-center">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-poetic-ink">কবির জীবনী</h1>
        <div className="w-20 md:w-24 h-1.5 bg-poetic-clay mx-auto"></div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 md:gap-20">
        <div className="lg:col-span-1">
           <div className="lg:sticky lg:top-28">
             <div className="relative group mb-8">
               <div className="absolute -inset-4 border border-poetic-clay/20 -z-10 translate-x-4 translate-y-4"></div>
               <img 
                 src="https://picsum.photos/seed/poet-alt/600/800" 
                 alt="Poet" 
                 className="w-full rounded-sm shadow-xl grayscale hover:grayscale-0 transition-all duration-700" 
               />
             </div>
             <h3 className="text-2xl font-serif font-bold text-poetic-ink mb-2">{POET_INFO.name}</h3>
             <p className="text-xs font-black text-poetic-clay uppercase tracking-[0.3em] mb-6">{POET_INFO.tagline}</p>
             <div className="flex flex-wrap gap-4">
                <a href={POET_INFO.social.facebook} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-white border border-poetic-clay/10 rounded-sm text-[10px] font-black uppercase tracking-widest hover:bg-poetic-ink hover:text-white transition-all">Facebook</a>
                <a href={POET_INFO.social.twitter} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-white border border-poetic-clay/10 rounded-sm text-[10px] font-black uppercase tracking-widest hover:bg-poetic-ink hover:text-white transition-all">Twitter</a>
             </div>
           </div>
        </div>

        <div className="lg:col-span-2 space-y-12 font-sans leading-loose text-poetic-stone">
          <section className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-poetic-ink border-b border-poetic-clay/10 pb-4">শুরুর কথা</h2>
            <p className="text-lg font-semibold leading-relaxed">
              {POET_INFO.bio}
            </p>
            <p className="text-lg font-semibold">
              কবিতার সাথে আমার সখ্যতা সেই শৈশব থেকেই। যখন আমি বর্ণমালা শিখছি, তখনই মনে হতো শব্দগুলো যেন আমার সাথে কথা বলছে। খাতা-কলম হাতে পেলেই অজানা কোনো আবেগে হিজিবিজি কাটতাম, যা পরবর্তীতে পূর্ণাঙ্গ কবিতার রূপ নিত।
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-poetic-ink border-b border-poetic-clay/10 pb-4">অনুপ্রেরণা ও দর্শন</h2>
            <p className="text-lg font-semibold">
              আমার লেখার মূল অনুপ্রেরণা হলো সাধারণ মানুষের যাপিত জীবন। তাদের সুখ-দুঃখ, স্বপ্ন আর সংগ্রামকে আমি কবিতার ফ্রেমে বন্দী করতে চাই। জীবনানন্দ দাশের নির্জনতা আর রবীন্দ্রনাথের বিশালতা আমাকে প্রতিনিয়ত নতুন কিছু সৃষ্টি করতে শেখায়।
            </p>
            <blockquote className="border-l-8 border-poetic-clay pl-8 py-8 bg-white/50 rounded-sm italic-none">
              <p className="text-2xl md:text-3xl font-serif font-bold text-poetic-ink leading-tight">
                "আমি বিশ্বাস করি, একটি শুদ্ধ কবিতা এক হাজার স্লোগানের চেয়েও শক্তিশালী। এটি মানুষের চিন্তার জগতে নিঃশব্দ বিপ্লব ঘটাতে সক্ষম।"
              </p>
            </blockquote>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-poetic-ink border-b border-poetic-clay/10 pb-4">ভবিষ্যৎ পরিকল্পনা</h2>
            <p className="text-lg font-semibold">
              খুব শীঘ্রই আমার প্রথম কাব্যগ্রন্থ "মেঘের খেয়া" প্রকাশিত হতে যাচ্ছে। এছাড়া আমি একটি ডিজিটাল কবিতা ল্যাব তৈরি করার পরিকল্পনা করছি যেখানে তরুণ লেখকরা তাদের সৃজনশীলতা ফুটিয়ে তোলার সুযোগ পাবেন।
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
