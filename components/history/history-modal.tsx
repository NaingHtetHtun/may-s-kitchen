import React, { useRef } from 'react';
import { useHistory } from '../../hooks/use-history';
import { X, Search } from 'lucide-react';
import { HistoryItem } from './history-item';
import { ClearHistoryButton } from './clear-history-button';
import { useFocusTrap } from '../../lib/a11y';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (item: any) => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ isOpen, onClose, onSelect }) => {
  const { history } = useHistory();
  const [searchTerm, setSearchTerm] = React.useState('');
  const modalRef = useRef<HTMLDivElement>(null);

  useFocusTrap(isOpen, modalRef);

  if (!isOpen) return null;

  const filteredHistory = history.filter(
    (item) =>
      item.recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.ingredients.some((i) => i.toLowerCase().includes(searchTerm.toLowerCase())),
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div
        ref={modalRef}
        className="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="history-modal-title"
      >
        <div className="p-8 border-b border-slate-200 dark:border-gray-800 flex justify-between items-center">
          <div>
            <h2
              id="history-modal-title"
              className="text-2xl font-black text-slate-900 dark:text-white"
            >
              Past Creations
            </h2>
            <p className="text-slate-600 text-sm">Review your kitchen journey with May</p>
          </div>
          <div className="flex items-center gap-4">
            <ClearHistoryButton />
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6 text-slate-500" />
            </button>
          </div>
        </div>

        <div className="p-8">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by title or ingredients..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-gray-800 rounded-2xl border-none focus:ring-2 focus:ring-[#d32f2f] transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="max-h-[400px] overflow-y-auto pr-2 space-y-4 custom-scrollbar">
            {filteredHistory.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-500 italic">No past creations found...</p>
              </div>
            ) : (
              filteredHistory.map((item) => (
                <HistoryItem
                  key={item.id}
                  item={item}
                  onSelect={(selected) => {
                    onSelect(selected);
                    onClose();
                  }}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
