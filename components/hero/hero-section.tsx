import React from 'react';
import { Sparkles } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[#E33834]/5 dark:bg-[#E33834]/10 border border-[#E33834]/20 text-[#E33834] text-xs font-black uppercase tracking-widest mb-10 animate-bounce mx-auto">
          <Sparkles className="w-4 h-4" />
          <span>May’s AI-Powered Kitchen</span>
        </div>

        <h1 className="text-5xl sm:text-8xl font-black tracking-tighter text-[#121212] dark:text-[#FAFAFA] mb-8 max-w-4xl mx-auto">
          Cook with{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E33834] to-[#B71C1C] brand-font italic pb-2">
            Strawberry Magic
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-[#333333] dark:text-[#E0E0E0] max-w-2xl mx-auto leading-relaxed font-medium">
          Enter your ingredients → Get Myanmar-style magic. Let Chef May transform your pantry into
          a <span className="text-[#E33834]">culinary masterpiece</span>.
        </p>

        <div className="mt-16 flex justify-center">
          <div className="relative group">
            {/* Sophisticated Strawberry Float */}
            <div className="absolute -inset-10 bg-gradient-to-r from-[#E33834] to-[#B71C1C] rounded-full blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity"></div>
            <div className="w-32 h-32 bg-white dark:bg-[#121212] rounded-[3rem] flex items-center justify-center shadow-2xl relative float-animation border border-[#E0E0E0] dark:border-[#333333]">
              <div className="relative">
                <span className="text-6xl filter drop-shadow-xl select-none">🍓</span>
                <div className="absolute -top-2 -right-2 bg-[#E33834] text-white text-[10px] font-black p-1.5 rounded-lg shadow-lg rotate-12">
                  CHEF MAY
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorations following 60-30-10 palette */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-[0.03] dark:opacity-[0.05]">
        <div className="absolute top-10 left-[10%] w-64 h-64 bg-[#E33834] rounded-full blur-[120px]"></div>
        <div className="absolute bottom-10 right-[10%] w-96 h-96 bg-[#E33834] rounded-full blur-[150px]"></div>
      </div>
    </section>
  );
};
