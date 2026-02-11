import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Footer } from './components/layout/footer';
import { HeroSection } from './components/hero/hero-section';
import { HistoryProvider } from './context/HistoryContext';
import { I18nProvider } from './lib/i18n';
import { SkipToContent } from './lib/a11y';
import { HomePage } from './pages/home';
import { AboutPage } from './pages/about';
import { ScrollToTop } from './components/ui/scroll-to-top';
import { CookieConsent } from './components/ui/cookie-consent';
import { Logo } from './components/ui/logo';
import { ThemeToggle } from './components/ui/theme-toggle';
import { Menu, X, ChefHat, Utensils } from 'lucide-react';

const queryClient = new QueryClient();

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>('home');
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#121212] flex flex-col transition-colors duration-500 selection:bg-[#E33834]/20">
      <SkipToContent />

      <nav className="sticky top-0 z-50 w-full bg-white/90 dark:bg-[#121212]/90 backdrop-blur-md border-b border-slate-200 dark:border-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <Logo size="md" />
            </div>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center space-x-10">
              <button
                onClick={() => setCurrentPage('home')}
                className={`text-xs font-black uppercase tracking-[0.2em] transition-all hover:scale-105 ${currentPage === 'home' ? 'text-[#E33834]' : 'text-slate-700 dark:text-[#E0E0E0]'}`}
              >
                Kitchen
              </button>
              <button
                onClick={() => setCurrentPage('about')}
                className={`text-xs font-black uppercase tracking-[0.2em] transition-all hover:scale-105 ${currentPage === 'about' ? 'text-[#E33834]' : 'text-slate-700 dark:text-[#E0E0E0]'}`}
              >
                The Chef
              </button>
              <div className="h-6 w-px bg-slate-200 dark:bg-[#333333]" />
              <ThemeToggle />
            </div>

            {/* Mobile actions */}
            <div className="md:hidden flex items-center gap-3">
              <button
                onClick={() => setIsNavOpen((prev) => !prev)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:text-[#d32f2f] hover:bg-red-50 transition-colors"
                aria-label="Toggle menu"
                aria-expanded={isNavOpen}
              >
                {isNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden ${isNavOpen ? 'block' : 'hidden'}`}>
          <div className="px-4 pb-4 pt-2 space-y-2 border-t border-slate-200 dark:border-[#333333]">
            <button
              onClick={() => {
                setCurrentPage('home');
                setIsNavOpen(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left text-slate-700 dark:text-[#E0E0E0] hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
            >
              <Utensils className="w-5 h-5 text-[#d32f2f]" />
              <span className="font-bold uppercase tracking-[0.2em] text-[11px]">Kitchen</span>
            </button>
            <button
              onClick={() => {
                setCurrentPage('about');
                setIsNavOpen(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left text-slate-700 dark:text-[#E0E0E0] hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
            >
              <ChefHat className="w-5 h-5 text-[#d32f2f]" />
              <span className="font-bold uppercase tracking-[0.2em] text-[11px]">The Chef</span>
            </button>
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-[#333333]">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-600 dark:text-[#E0E0E0]">
                Theme
              </span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {currentPage === 'home' ? (
          <>
            <HeroSection />
            <HomePage />
          </>
        ) : (
          <AboutPage />
        )}
      </main>

      <Footer />

      <ScrollToTop />
      <CookieConsent />
    </div>
  );
};

const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
      <HistoryProvider>
        <AppContent />
      </HistoryProvider>
    </I18nProvider>
  </QueryClientProvider>
);

export default App;
