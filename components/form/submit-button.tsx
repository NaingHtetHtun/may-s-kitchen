import React from 'react';
import { Utensils } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SubmitButtonProps {
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export const SubmitButton: React.FC<SubmitButtonProps> = ({
  isLoading,
  disabled,
  onClick,
  className,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={cn(
        'w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-xl relative overflow-hidden group',
        disabled || isLoading
          ? 'bg-slate-200 dark:bg-gray-800 text-slate-400 cursor-not-allowed'
          : 'bg-gradient-to-r from-[#e53935] to-[#d32f2f] text-white hover:scale-[1.01] active:scale-95 shadow-red-500/20 hover:shadow-red-500/40',
        className,
      )}
    >
      {isLoading ? (
        <>
          <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
          <span>May is Cooking...</span>
        </>
      ) : (
        <>
          <Utensils className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span>May’s Cooking Magic 🍳</span>
        </>
      )}
    </button>
  );
};
