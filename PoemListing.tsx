
import React, { useState, useMemo } from 'react';
import { poems } from '../data/poems';
import { Category } from '../types';
import { ICONS } from '../constants';
import PoemCard from '../components/PoemCard';

const PoemListing: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');

  const filteredPoems = useMemo(() => {
    return poems.filter(poem => {
      const matchesSearch = poem.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          poem.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || poem.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 animate-in fade-in duration-500 bg-poetic-paper min-h-screen">
      <div className="text-center mb-12 md:mb-20">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 text-poetic-ink">কাব্য সম্ভার</h1>
        <div className="w-16 h-1 bg-poetic-clay mx-auto mb-4"></div>
        <p className="text-poetic-stone font-bold uppercase tracking-widest text-xs">আপনার পছন্দের কবিতাটি খুঁজে নিন</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Sidebar/Filter */}
        <aside className="w-full lg:w-72 space-y-10 lg:sticky lg:top-28">
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-poetic-clay mb-6">অনুসন্ধান</h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="শিরোনাম বা শব্দ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-6 py-4 bg-white border border-poetic-clay/10 rounded-sm focus:outline-none focus:ring-2 focus:ring-poetic-clay/20 text-sm font-bold shadow-sm"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-poetic-stone">
                {ICONS.SEARCH}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-poetic-clay mb-6">বিভাগসমূহ</h3>
            <div className="flex flex-wrap lg:flex-col gap-2">
              <button 
                onClick={() => setSelectedCategory('all')}
                className={`text-left px-5 py-3 rounded-sm text-xs font-bold uppercase tracking-widest transition-all ${selectedCategory === 'all' ? 'bg-poetic-ink text-poetic-paper' : 'bg-white border border-poetic-clay/5 hover:border-poetic-clay/20 text-poetic-stone'}`}
              >
                সব কবিতা
              </button>
              {Object.values(Category).map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left px-5 py-3 rounded-sm text-xs font-bold uppercase tracking-widest transition-all ${selectedCategory === cat ? 'bg-poetic-ink text-poetic-paper' : 'bg-white border border-poetic-clay/5 hover:border-poetic-clay/20 text-poetic-stone'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* List Content */}
        <main className="flex-1 w-full">
          <div className="mb-8 text-xs text-poetic-stone font-black uppercase tracking-[0.2em] border-b border-poetic-clay/10 pb-4">
            মোট {filteredPoems.length}টি কবিতা পাওয়া গেছে
          </div>
          {filteredPoems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPoems.map(poem => (
                <PoemCard key={poem.id} poem={poem} />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center bg-white/50 rounded-sm border-2 border-dashed border-poetic-clay/10">
              <p className="text-poetic-stone font-serif text-xl font-bold">দুঃখিত, কোনো কবিতা পাওয়া যায়নি।</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default PoemListing;
