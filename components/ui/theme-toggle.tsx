
import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { cn } from '../../lib/utils';

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const saved = localStorage.getItem('theme') as 'light' | 'dark';
    if (saved) {
      setTheme(saved);
      document.documentElement.classList.toggle('dark', saved === 'dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.classList.toggle('dark', next === 'dark');
  };

  return (
    <button
      onClick={toggle}
      className={cn(
        "relative w-16 h-9 rounded-full p-1 transition-all duration-500 focus:outline-none ring-offset-2 focus:ring-2 focus:ring-[#E33834]",
        theme === 'light' ? "bg-[#E0E0E0]" : "bg-[#333333]"
      )}
      aria-label="Toggle theme"
    >
      <div
        className={cn(
          "w-7 h-7 rounded-xl flex items-center justify-center transition-all duration-500 shadow-xl",
          theme === 'light' 
            ? "translate-x-0 bg-white" 
            : "translate-x-7 bg-[#E33834]"
        )}
      >
        {theme === 'light' ? (
          <Sun className="w-4 h-4 text-[#00B4D8]" /> // Sky Blue Accent
        ) : (
          <Moon className="w-4 h-4 text-[#FFB800]" /> // Amber Pop Accent
        )}
      </div>
    </button>
  );
};
