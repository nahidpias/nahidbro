
import React from 'react';
import { Link } from 'react-router-dom';
import { poems } from '../data/poems';
import { POET_INFO, ICONS } from '../constants';
import PoemCard from '../components/PoemCard';

const Home: React.FC = () => {
  const featuredPoems = poems.filter(p => p.isFeatured).slice(0, 3);
  const todaysPoem = poems[Math.floor(Math.random() * poems.length)];

  return (
    <div className="animate-in fade-in duration-1000 bg-poetic-paper">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden border-b border-poetic-clay/10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')] opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-poetic-clay/5 to-poetic-paper"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6 md:space-y-8">
          <div className="w-12 h-[3px] bg-poetic-clay mx-auto mb-4"></div>
          <h1 className="text-5xl md:text-8xl font-serif font-bold tracking-tight text-poetic-ink leading-tight">
            নাহিদ আল আসাদ <span className="text-poetic-clay">পিয়াস</span>
          </h1>
          <p className="text-lg md:text-3xl text-poetic-stone font-serif font-bold tracking-wide">
            {POET_INFO.tagline}
          </p>
          <div className="pt-8 md:pt-12 flex flex-col sm:flex-row gap-4 md:gap-6 justify-center">
            <Link 
              to="/poems" 
              className="w-full sm:w-auto px-10 md:px-12 py-4 bg-poetic-ink text-poetic-paper hover:bg-poetic-clay transition-all duration-500 font-bold tracking-widest text-sm uppercase shadow-xl"
            >
              কাব্যলোক প্রবেশ করুন
            </Link>
            <Link 
              to="/about" 
              className="w-full sm:w-auto px-10 md:px-12 py-4 border-2 border-poetic-ink text-poetic-ink hover:bg-poetic-ink hover:text-poetic-paper transition-all duration-500 font-bold tracking-widest text-sm uppercase"
            >
              কবির পরিচিতি
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 md:py-40 px-6 bg-white/30 backdrop-blur-md">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="order-2 md:order-1 space-y-8 md:space-y-10">
            <h2 className="text-xs font-bold tracking-[0.4em] uppercase text-poetic-clay border-l-4 border-poetic-clay pl-4">জীবন দর্শন</h2>
            <p className="text-3xl md:text-5xl font-serif font-bold leading-[1.3] text-poetic-ink">
              "কবিতা হলো আত্মার <span className="text-poetic-clay">দীর্ঘশ্বাস</span> আর এক নির্মল <span className="text-poetic-gold font-black">বিপ্লব</span>।"
            </p>
            <p className="text-poetic-stone leading-relaxed font-sans text-lg md:text-xl font-medium">
              {POET_INFO.philosophy}
            </p>
          </div>
          <div className="order-1 md:order-2 relative group">
            <div className="absolute -inset-4 md:-inset-6 border-2 border-poetic-clay/30 -z-10 translate-x-4 translate-y-4 md:translate-x-12 md:translate-y-12 transition-transform duration-700"></div>
            <img 
              src="https://images.unsplash.com/photo-1544642899-f0d6e5f6ed6a?q=80&w=800&h=1000&auto=format&fit=crop" 
              alt="Poet Portrait" 
              className="w-full grayscale hover:grayscale-0 contrast-110 shadow-lg transition-all duration-1000"
            />
          </div>
        </div>
      </section>

      {/* Featured Poem (Today's Highlight) */}
      <section className="py-24 md:py-32 px-6 bg-poetic-ink text-poetic-paper">
        <div className="max-w-4xl mx-auto text-center space-y-10 md:space-y-12">
            <span className="text-xs font-bold tracking-[0.5em] text-poetic-gold uppercase">আজকের পঙ্ক্তি</span>
            <div className="space-y-6">
                <h3 className="text-3xl md:text-6xl font-serif font-bold">{todaysPoem.title}</h3>
                <div className="w-16 md:w-20 h-1 bg-poetic-gold mx-auto"></div>
                <p className="text-xl md:text-3xl font-serif leading-loose whitespace-pre-line font-bold px-0 md:px-4">
                    {todaysPoem.content}
                </p>
            </div>
            <Link to={`/poems/${todaysPoem.slug}`} className="inline-block mt-6 font-bold text-poetic-gold border-b-2 border-poetic-gold pb-1 hover:text-white hover:border-white transition-all">
                সম্পূর্ণ কবিতাটি পড়ুন &rarr;
            </Link>
        </div>
      </section>

      {/* Detailed Biography Section */}
      <section className="py-24 md:py-40 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-poetic-ink mb-6">জীবন বৃত্তান্ত</h2>
            <div className="w-20 md:w-24 h-1.5 bg-poetic-clay mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {[
              { title: "জন্ম ও শৈশব", content: POET_INFO.lifeStory.earlyLife },
              { title: "শিক্ষা ও সাধনা", content: POET_INFO.lifeStory.education },
              { title: "ভবিষ্যৎ লক্ষ্য", content: POET_INFO.lifeStory.vision }
            ].map((item, idx) => (
              <div key={idx} className="p-8 md:p-10 bg-white border border-poetic-clay/10 shadow-sm hover:shadow-md transition-shadow duration-500 rounded-lg">
                <h3 className="font-bold text-poetic-clay uppercase tracking-widest text-xs md:sm mb-6 border-b border-poetic-clay/10 pb-2">{item.title}</h3>
                <p className="text-base md:text-lg font-sans leading-relaxed font-semibold text-poetic-stone italic-none">{item.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 md:mt-24 p-8 md:p-12 bg-white/50 border border-poetic-clay/5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-10 md:gap-12 text-center md:text-left">
            <div className="space-y-4">
              <h4 className="text-2xl font-serif font-bold">যোগাযোগ ও সোশ্যাল মিডিয়া</h4>
              <p className="text-poetic-stone font-bold uppercase tracking-widest text-[10px] md:text-xs">আপনার বার্তা পাঠান সরাসরি</p>
            </div>
            <div className="flex gap-8 md:gap-10">
              <a href={POET_INFO.social.facebook} target="_blank" rel="noopener noreferrer" className="text-poetic-ink hover:text-poetic-clay scale-125 md:scale-150 transition-all">{ICONS.FACEBOOK}</a>
              <a href={POET_INFO.social.twitter} target="_blank" rel="noopener noreferrer" className="text-poetic-ink hover:text-poetic-clay scale-125 md:scale-150 transition-all">{ICONS.TWITTER}</a>
              <a href={`mailto:${POET_INFO.social.email}`} className="text-poetic-ink hover:text-poetic-clay scale-125 md:scale-150 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l12-9.725v15.438h-24v-15.438l12 9.725z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Collections */}
      <section className="py-24 md:py-40 px-6 bg-poetic-clay/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 md:mb-16 border-b-2 border-poetic-clay/20 pb-6 gap-4">
             <h2 className="text-3xl md:text-4xl font-serif font-bold text-poetic-ink">সাম্প্রতিক সংগ্রহ</h2>
             <Link to="/poems" className="text-poetic-clay font-bold uppercase tracking-[0.2em] text-xs md:sm hover:translate-x-2 transition-transform">সকল কবিতা &rarr;</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-1">
            {featuredPoems.map(poem => (
              <PoemCard key={poem.id} poem={poem} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
