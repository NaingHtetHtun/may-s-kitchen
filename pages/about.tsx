import React, { useEffect } from 'react';
import { Heart, Sparkles, Quote, ChefHat } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    trackEvent('chef_bio_viewed');
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:py-24" id="main-content">
      <div className="relative mb-16 flex flex-col items-center text-center">
        <div className="relative group mb-10">
          <div className="absolute -inset-2 bg-gradient-to-r from-[#e53935] to-[#d32f2f] rounded-full blur opacity-25 group-hover:opacity-50 transition-opacity"></div>
          <div className="w-40 h-40 bg-white dark:bg-gray-800 rounded-full p-2 relative shadow-2xl overflow-hidden">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=May&backgroundColor=ffdfbf"
              className="w-full h-full rounded-full object-cover scale-110"
              alt="Chef May"
            />
          </div>
          <div className="absolute bottom-0 right-0 p-3 bg-[#d32f2f] text-white rounded-full shadow-lg border-4 border-white dark:border-gray-900">
            <ChefHat className="w-6 h-6" />
          </div>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white mb-6">
          Meet Chef <span className="brand-font italic text-[#d32f2f]">May</span>
        </h1>
        <p className="text-xl text-slate-600 dark:text-gray-400 font-medium max-w-2xl leading-relaxed">
          Turning simple ingredients into Myanmar magic with a sprinkle of AI innovation and a whole
          lot of heart. ❤️
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div className="bg-white dark:bg-gray-900 p-10 rounded-[3rem] shadow-xl border border-slate-200 dark:border-red-900/20 relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 opacity-5 group-hover:scale-110 transition-transform">
            <Quote size={200} className="text-red-500" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-[#d32f2f]" /> My Philosophy
          </h3>
          <p className="text-slate-600 dark:text-gray-300 text-lg leading-relaxed relative z-10">
            "I believe cooking should be accessible, joyful, and deeply personal. Whether you have a
            full pantry or just a few leftovers, there's always a story to be told on a plate. My
            AI-powered kitchen helps you find that story."
          </p>
        </div>

        <div className="bg-gradient-to-br from-[#d32f2f] to-[#b71c1c] p-10 rounded-[3rem] shadow-xl text-white">
          <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
            <Heart className="w-6 h-6 fill-white" /> Myanmar Roots
          </h3>
          <p className="text-white/80 text-lg leading-relaxed mb-8">
            Based in Yangon, May bridges the gap between traditional Burmese culinary arts and
            modern technology. From Mohinga to modern fusion, every recipe is crafted to taste like
            home.
          </p>
          <div className="flex gap-4">
            <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 font-bold text-sm">
              1,000+ Recipes
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 font-bold text-sm">
              AI Powered
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
