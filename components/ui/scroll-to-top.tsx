
import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { cn } from '../../lib/utils';

export const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    const element = document.getElementById('recipe-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <button
      onClick={scrollToTop}
      className={cn(
        "fixed bottom-8 right-8 z-[60] p-4 rounded-2xl bg-gradient-to-br from-[#e53935] to-[#d32f2f] text-white shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-90 group focus:outline-none focus:ring-4 focus:ring-red-500/20",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      )}
      aria-label="Scroll back to cooking"
    >
      <div className="relative">
        <ChevronUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
        <span className="absolute -top-1 -right-1 text-xs">🍓</span>
      </div>
    </button>
  );
};
