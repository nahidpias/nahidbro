
import React from 'react';
import { Link } from 'react-router-dom';
import { Poem } from '../types';

interface PoemCardProps {
  poem: Poem;
}

const PoemCard: React.FC<PoemCardProps> = ({ poem }) => {
  return (
    <Link 
      to={`/poems/${poem.slug}`}
      className="group block p-8 md:p-10 bg-white border border-poetic-clay/5 hover:border-poetic-clay/20 transition-all duration-500 shadow-sm hover:shadow-md rounded-sm"
    >
      <div className="flex flex-col gap-4 md:gap-5">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-black tracking-[0.3em] text-poetic-clay uppercase">
            {poem.category}
          </span>
          <span className="text-[10px] text-poetic-stone font-bold tracking-widest">{poem.year}</span>
        </div>
        <h3 className="text-xl md:text-2xl font-serif font-bold text-poetic-ink group-hover:text-poetic-clay transition-colors duration-300">
          {poem.title}
        </h3>
        <p className="text-poetic-stone line-clamp-2 text-sm leading-relaxed font-sans font-semibold">
          {poem.content.split('\n')[0]}...
        </p>
        <div className="pt-4 border-t border-poetic-clay/5 mt-auto">
          <span className="text-xs font-black text-poetic-clay flex items-center gap-3 uppercase tracking-widest">
            সম্পূর্ণ পড়ুন <span className="text-xl group-hover:translate-x-3 transition-transform">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default PoemCard;
