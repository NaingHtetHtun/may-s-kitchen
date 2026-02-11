import React, { useState } from 'react';
import { Trash2, AlertTriangle, X } from 'lucide-react';
import { useHistory } from '../../hooks/use-history';
import { trackEvent } from '../../lib/analytics';

export const ClearHistoryButton: React.FC = () => {
  const [showConfirm, setShowConfirm] = useState(false);
  const { clearHistory, history } = useHistory();

  const handleClear = () => {
    clearHistory();
    trackEvent('history_cleared');
    setShowConfirm(false);
  };

  if (history.length === 0) return null;

  return (
    <>
      <button
        onClick={() => setShowConfirm(true)}
        className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-gray-400 hover:text-red-500 transition-colors"
      >
        <Trash2 className="w-4 h-4" />
        Clear My History
      </button>

      {showConfirm && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-8 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-red-900/20">
            <div className="w-16 h-16 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-6">
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Clear all recipes?
            </h3>
            <p className="text-gray-500 text-sm mb-8 leading-relaxed">
              May won't be able to recover your past creations. Are you sure you want to spill the
              beans?
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-4 py-3 rounded-2xl font-bold bg-slate-50 dark:bg-gray-800 text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleClear}
                className="flex-1 px-4 py-3 rounded-2xl font-bold bg-red-500 text-white hover:bg-red-600 transition-colors"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
