import React from 'react';
import { cn } from '../../lib/utils';

interface RecipeCardProps {
  children: React.ReactNode;
  className?: string;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ children, className }) => {
  return (
    <div
      className={cn(
        'relative p-[2px] rounded-[3rem] bg-gradient-to-br from-rose-400 via-[#e53935] to-[#d32f2f] shadow-2xl transition-all duration-500 hover:shadow-red-500/20',
        className,
      )}
    >
      <div className="bg-white dark:bg-gray-900 rounded-[2.9rem] overflow-hidden h-full">
        <div className="p-1 px-8 pt-6 flex justify-between items-center bg-slate-50/80 dark:bg-red-950/10 border-b border-red-100 dark:border-red-900/20">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#d32f2f]/60">
            May’s Creation
          </span>
          <div className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#d32f2f]/20" />
            ))}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
};
