import React, { useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

interface IngredientsInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const IngredientsInput: React.FC<IngredientsInputProps> = ({
  value,
  onChange,
  placeholder = 'e.g., ကြက်သား, ငရုတ်သီး, နံနံ...',
  className,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const maxLength = 300;

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [value]);

  return (
    <div className="space-y-2">
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, maxLength))}
          placeholder={placeholder}
          rows={3}
          className={cn(
            'w-full bg-slate-50 dark:bg-gray-800/50 border-2 border-transparent focus:border-[#e53935] focus:ring-0 rounded-2xl px-5 py-4 outline-none transition-all resize-none text-lg text-slate-700 dark:text-gray-200',
            className,
          )}
        />
        <div className="absolute bottom-3 right-4">
          <span
            className={cn(
              'text-xs font-medium transition-colors',
              value.length >= maxLength ? 'text-[#d32f2f]' : 'text-gray-400',
            )}
          >
            {value.length}/{maxLength}
          </span>
        </div>
      </div>
    </div>
  );
};
