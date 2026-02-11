
import React from 'react';
import { Sparkles } from 'lucide-react';

interface TipsSectionProps {
  tip: string;
}

export const TipsSection: React.FC<TipsSectionProps> = ({ tip }) => {
  return (
    <div className="relative overflow-hidden p-8 bg-[#fce4ec] dark:bg-pink-950/20 rounded-[2.5rem] border-2 border-[#e91e63]/10 transition-transform hover:scale-[1.01]">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Sparkles size={120} className="text-[#e91e63]" />
      </div>
      <div className="flex items-start gap-6 relative z-10">
        <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-xl shrink-0">
          <Sparkles className="w-8 h-8 text-[#e91e63] animate-pulse" />
        </div>
        <div>
          <h4 className="text-xl font-black text-[#880e4f] dark:text-pink-300 mb-2 uppercase tracking-wide">
            May’s Tip 🍓
          </h4>
          <p className="text-[#880e4f]/80 dark:text-pink-100/80 italic leading-relaxed text-lg">
            "{tip}"
          </p>
        </div>
      </div>
    </div>
  );
};
