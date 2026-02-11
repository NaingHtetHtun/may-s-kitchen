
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

const queryClient = new QueryClient();

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>('home');

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#121212] flex flex-col transition-colors duration-500 selection:bg-[#E33834]/20">
      <SkipToContent />
      
      <nav className="sticky top-0 z-50 w-full bg-[#FAFAFA]/90 dark:bg-[#121212]/90 backdrop-blur-md border-b border-[#E0E0E0] dark:border-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <Logo size="md" />
            </div>

            <div className="flex items-center space-x-10">
              <button 
                onClick={() => setCurrentPage('home')}
                className={`text-xs font-black uppercase tracking-[0.2em] transition-all hover:scale-105 ${currentPage === 'home' ? 'text-[#E33834]' : 'text-[#333333] dark:text-[#E0E0E0]'}`}
              >
                Kitchen
              </button>
              <button 
                onClick={() => setCurrentPage('about')}
                className={`text-xs font-black uppercase tracking-[0.2em] transition-all hover:scale-105 ${currentPage === 'about' ? 'text-[#E33834]' : 'text-[#333333] dark:text-[#E0E0E0]'}`}
              >
                The Chef
              </button>
              <div className="h-6 w-px bg-[#E0E0E0] dark:bg-[#333333]" />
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
