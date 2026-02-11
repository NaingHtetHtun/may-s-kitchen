
import React from 'react';
import { Copy, Share2, Heart, Check } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import { cn } from '../../lib/utils';

interface ActionBarProps {
  recipeTitle: string;
  onSave?: () => void;
  isSaved?: boolean;
}

export const ActionBar: React.FC<ActionBarProps> = ({ recipeTitle, onSave, isSaved }) => {
  const { copySuccess } = useToast();
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`Check out this recipe: ${recipeTitle}`);
    copySuccess();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const actions = [
    { 
      icon: copied ? Check : Copy, 
      label: 'Copy Link', 
      onClick: handleCopy, 
      color: 'text-[#d32f2f] dark:text-[#ff8a80]' 
    },
    { 
      icon: Share2, 
      label: 'Share', 
      onClick: () => {}, 
      color: 'text-[#e53935] dark:text-[#ff5252]' 
    },
    { 
      icon: Heart, 
      label: isSaved ? 'Saved' : 'Save', 
      onClick: onSave, 
      color: isSaved ? 'text-[#d32f2f] fill-[#d32f2f]' : 'text-[#ffcdd2] dark:text-[#4a0e0e]' 
    },
  ];

  return (
    <div className="flex items-center gap-3">
      {actions.map((action, i) => (
        <button
          key={i}
          onClick={action.onClick}
          className={cn(
            "group relative p-3 rounded-2xl bg-white dark:bg-[#2d0a0a] hover:bg-[#fff5f5] dark:hover:bg-[#4a0e0e] transition-all border border-[#ffcdd2] dark:border-[#4a0e0e] shadow-sm",
            action.color
          )}
          title={action.label}
        >
          <action.icon className="w-5 h-5" />
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-[#d32f2f] text-white text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
            {action.label}
          </span>
        </button>
      ))}
    </div>
  );
};
