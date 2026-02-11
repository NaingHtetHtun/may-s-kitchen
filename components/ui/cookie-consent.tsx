import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

export const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('mays_kitchen_cookie_consent');
    let timer: ReturnType<typeof setTimeout> | null = null;
    if (!consent) {
      timer = setTimeout(() => setIsVisible(true), 1500);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  const handleAccept = () => {
    localStorage.setItem('mays_kitchen_cookie_consent', 'true');
    setIsVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem('mays_kitchen_cookie_consent', 'false');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md z-[70] animate-in slide-in-from-bottom-10 duration-500">
      <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-6 shadow-2xl border border-slate-200 dark:border-red-900/20 flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-xl shrink-0">
            <Cookie className="w-6 h-6 text-[#d32f2f]" />
          </div>
          <div className="flex-grow">
            <h4 className="font-black text-slate-900 dark:text-white mb-1">
              A sweet kitchen note 🍪
            </h4>
            <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
              May uses cookies to remember your recipes and culinary preferences. It helps us keep
              the kitchen warm for your return!
            </p>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleAccept}
            className="flex-1 py-2.5 rounded-xl bg-[#d32f2f] text-white font-bold text-sm hover:bg-[#b71c1c] transition-all"
          >
            Accept
          </button>
          <button
            onClick={handleReject}
            className="flex-1 py-2.5 rounded-xl bg-slate-50 dark:bg-gray-800 text-slate-600 dark:text-gray-400 font-bold text-sm hover:bg-slate-100 dark:hover:bg-gray-700 transition-all"
          >
            Only essential
          </button>
        </div>
      </div>
    </div>
  );
};
