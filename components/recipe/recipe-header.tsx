import React from 'react';
import { Calendar } from 'lucide-react';
import { formatDate } from '../../lib/utils';

interface RecipeHeaderProps {
  title: string;
  timestamp?: Date;
}

export const RecipeHeader: React.FC<RecipeHeaderProps> = ({ title, timestamp = new Date() }) => {
  return (
    <div className="space-y-3">
      <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white flex items-center gap-3 flex-wrap">
        <span className="text-4xl">👩‍🍳</span>
        {title}
      </h2>
      <div className="flex items-center gap-2 text-slate-500 dark:text-gray-500 text-sm font-medium">
        <Calendar className="w-4 h-4" />
        <span>Created {formatDate(timestamp)}</span>
      </div>
    </div>
  );
};
