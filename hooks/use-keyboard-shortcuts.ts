
import { useEffect } from 'react';

interface ShortcutsProps {
  onSumbit?: () => void;
  onClose?: () => void;
}

export const useKeyboardShortcuts = ({ onSumbit, onClose }: ShortcutsProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + Enter to submit
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        onSumbit?.();
      }

      // Escape to close
      if (e.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSumbit, onClose]);
};
