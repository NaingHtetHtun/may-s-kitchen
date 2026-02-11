import { useState, useCallback } from 'react';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
  duration?: number;
}

export const useToast = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback(
    (message: string, type: Toast['type'] = 'info', duration = 3000) => {
      const id = Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, message, type, duration }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    },
    [],
  );

  const copySuccess = useCallback(() => {
    showToast('May says: Copied to clipboard! 🍓', 'success');
  }, [showToast]);

  const apiError = useCallback(
    (details?: string) => {
      showToast(`May says: Oh no! ${details || 'Something went wrong.'} 🍓`, 'error');
    },
    [showToast],
  );

  return { toasts, showToast, copySuccess, apiError };
};
