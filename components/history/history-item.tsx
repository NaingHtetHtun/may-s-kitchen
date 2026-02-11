import React from 'react';
import { Clock, ChevronRight } from 'lucide-react';
import { formatDate } from '../../lib/utils';
import { HistoryItem as HistoryItemType } from '../../types/recipe';

interface HistoryItemProps {
  item: HistoryItemType;
  onSelect: (item: HistoryItemType) => void;
}

export const HistoryItem: React.FC<HistoryItemProps> = ({ item, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(item)}
      className="w-full flex items-center gap-4 p-4 rounded-3xl bg-slate-50 dark:bg-gray-800 hover:bg-red-50 dark:hover:bg-red-950/20 group transition-all text-left border border-transparent hover:border-red-100"
    >
      <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
        {item.imageUrl ? (
          <img src={item.imageUrl} className="w-full h-full object-cover" alt="" />
        ) : (
          <span className="text-2xl">🍓</span>
        )}
      </div>
      <div className="flex-grow min-w-0">
        <h3 className="font-bold text-slate-900 dark:text-white truncate group-hover:text-[#d32f2f] transition-colors">
          {item.recipe.title}
        </h3>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {formatDate(item.timestamp)}
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <span className="truncate">{item.ingredients.slice(0, 3).join(', ')}...</span>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#d32f2f] transition-all transform group-hover:translate-x-1" />
    </button>
  );
};
