import React, { useEffect } from 'react';

/**
 * Simple focus trap for modals to ensure keyboard navigation stays within the active dialog.
 */
export const useFocusTrap = (
  isActive: boolean,
  containerRef: React.RefObject<HTMLElement | null>,
) => {
  useEffect(() => {
    if (!isActive || !containerRef.current) return;

    const focusableElements = containerRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleTab);
    firstElement?.focus();

    return () => window.removeEventListener('keydown', handleTab);
  }, [isActive, containerRef]);
};

/**
 * SkipToContent component for keyboard users to jump past navigation.
 * Using React.createElement instead of JSX because this is a .ts file (not .tsx)
 */
export const SkipToContent = () =>
  React.createElement(
    'a',
    {
      href: '#main-content',
      className:
        'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-[#d32f2f] focus:text-white focus:rounded-xl focus:font-bold focus:shadow-xl focus:outline-none',
    },
    'Skip to Content',
  );
