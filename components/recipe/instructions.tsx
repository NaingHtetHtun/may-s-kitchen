import React from 'react';

interface InstructionsProps {
  instructions: string[];
}

export const Instructions: React.FC<InstructionsProps> = ({ instructions }) => {
  return (
    <div className="space-y-8">
      <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
        <div className="w-2 h-8 bg-gradient-to-b from-[#e53935] to-[#d32f2f] rounded-full" />
        ချက်ပြုတ်နည်း (Instructions)
      </h3>
      <div className="space-y-10">
        {instructions.map((step, idx) => (
          <div key={idx} className="flex gap-6 group">
            <div className="flex flex-col items-center gap-2">
              <span className="flex-shrink-0 w-10 h-10 rounded-2xl bg-red-50 dark:bg-red-900/30 text-[#d32f2f] flex items-center justify-center font-black text-lg border border-red-100 dark:border-red-900/20 shadow-sm group-hover:bg-[#d32f2f] group-hover:text-white transition-colors">
                {idx + 1}
              </span>
              <div className="w-0.5 flex-grow bg-red-50 dark:bg-red-900/10 rounded-full" />
            </div>
            <div className="pt-1.5 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{idx % 2 === 0 ? '🔥' : '💡'}</span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Step {idx + 1}
                </span>
              </div>
              <p className="text-slate-600 dark:text-gray-300 text-lg leading-relaxed">{step}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
