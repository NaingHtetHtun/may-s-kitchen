import React from 'react';
import { ChefHat } from 'lucide-react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const sizeMap = {
    sm: 'w-8 h-8 text-xl',
    md: 'w-12 h-12 text-2xl',
    lg: 'w-20 h-20 text-4xl',
  };

  const iconSize = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-10 h-10',
  };

  return (
    <div className={`flex items-center gap-4 ${className}`} aria-label="May's Kitchen">
      <div className="relative group flex items-center justify-center">
        {/* The Sophisticated Strawberry */}
        <div
          className={`
          ${sizeMap[size].split(' ')[0]} ${sizeMap[size].split(' ')[1]}
          bg-[#E33834] relative flex items-center justify-center shadow-xl
          transition-transform duration-500 group-hover:scale-110
        `}
          style={{
            clipPath:
              "path('M12,2C11.5,2,11,2.1,10.5,2.4C10.5,2.4,10.5,2.4,10.5,2.4C10.3,2.5,10.1,2.6,9.9,2.8C9.4,3.1,9,3.6,8.8,4.2C8.7,4.4,8.6,4.7,8.6,5C8.6,5.1,8.6,5.2,8.6,5.3C8.6,5.4,8.6,5.5,8.6,5.6C7.5,5.6,6.5,5.9,5.7,6.4C4,7.5,3,9.5,3,11.5C3,15.5,7,21,12,22C17,21,21,15.5,21,11.5C21,9.5,20,7.5,18.3,6.4C17.5,5.9,16.5,5.6,15.4,5.6C15.4,5.5,15.4,5.4,15.4,5.3C15.4,5.2,15.4,5.1,15.4,5C15.4,4.7,15.3,4.4,15.2,4.2C15,3.6,14.6,3.1,14.1,2.8C13.9,2.6,13.7,2.5,13.5,2.4C13.5,2.4,13.5,2.4,13.5,2.4C13,2.1,12.5,2,12,2Z')",
            transform: 'scale(2.5)',
          }}
        >
          {/* Seeds */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-0.5 h-0.5 bg-white rounded-full"
                style={{
                  top: `${30 + i * 10}%`,
                  left: `${25 + Math.sin(i) * 20 + 25}%`,
                }}
              />
            ))}
          </div>
        </div>

        {/* The Chef Hat - Positioned on top of the strawberry */}
        <div className="absolute -top-1 z-10 drop-shadow-md transition-all group-hover:-translate-y-1">
          <ChefHat className={`text-white ${iconSize[size]}`} strokeWidth={2.5} />
        </div>

        {/* Leaf Detail */}
        <div className="absolute top-1 w-1/3 h-1.5 bg-[#4CAF50] rounded-full blur-[0.5px] opacity-80" />
      </div>

      <span
        className={`brand-font font-bold text-[#E33834] dark:text-[#E33834] select-none ${sizeMap[size].split(' ')[2]}`}
      >
        May's Kitchen
      </span>
    </div>
  );
};
