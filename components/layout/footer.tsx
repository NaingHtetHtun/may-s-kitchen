import React from 'react';
import { Instagram, Twitter, Facebook, Heart, Keyboard } from 'lucide-react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-slate-200 dark:border-red-900/30 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="text-lg font-bold brand-font text-[#d32f2f] mb-2">May's Kitchen</p>
            <p className="text-sm text-slate-600 dark:text-gray-400">
              © {year} May's Kitchen. All rights reserved.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-4 text-[10px] text-slate-500 font-medium uppercase tracking-widest border border-slate-200 dark:border-gray-800 px-4 py-1.5 rounded-full">
              <span className="flex items-center gap-1.5">
                <Keyboard className="w-3 h-3" /> Shortcuts:
              </span>
              <span>Cmd+Enter: Cook</span>
              <span>Esc: Close</span>
            </div>
            <p className="text-sm font-medium text-slate-700 dark:text-gray-300 flex items-center gap-2">
              Crafted with love by May <Heart className="w-4 h-4 text-[#d32f2f] fill-[#d32f2f]" />
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <button
                  key={i}
                  className="p-2 rounded-full bg-red-50 dark:bg-red-900/20 text-[#d32f2f] hover:bg-[#d32f2f] hover:text-white transition-all transform hover:-translate-y-1"
                >
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
