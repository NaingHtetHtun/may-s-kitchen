import React, { useState } from 'react';
import { Logo } from '../ui/logo';
import { ThemeToggle } from '../ui/theme-toggle';
import { Menu, X, User } from 'lucide-react';
import { cn } from '../../lib/utils';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'My Recipes', href: '#' },
    { name: 'Pantry', href: '#' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-slate-200 dark:border-red-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <Logo size="md" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-700 dark:text-gray-300 hover:text-[#d32f2f] dark:hover:text-[#e53935] font-medium transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#e53935] to-[#d32f2f] transition-all group-hover:w-full"></span>
              </a>
            ))}
            <div className="h-6 w-px bg-slate-200 dark:bg-gray-700 mx-2" />
            <ThemeToggle />
            <button className="flex items-center gap-2 p-1.5 rounded-full border border-red-100 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all">
              <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center">
                <User className="w-5 h-5 text-[#d32f2f]" />
              </div>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-[#d32f2f] hover:bg-red-50 focus:outline-none"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden absolute w-full bg-white dark:bg-gray-900 border-b border-slate-200 dark:border-red-900/30 transition-all duration-300 ease-in-out overflow-hidden',
          isMenuOpen ? 'max-h-64' : 'max-h-0',
        )}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-gray-200 hover:text-[#d32f2f] hover:bg-red-50 dark:hover:bg-red-950/30"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};
