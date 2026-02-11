import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div
      className="flex flex-col items-center justify-center py-12 gap-6"
      aria-label="May is cooking..."
    >
      <div className="relative w-24 h-24">
        {/* Strawberry Shape Loading Spinner */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#ff5252] to-[#d32f2f] rounded-[2rem] animate-pulse blur-xl opacity-20"></div>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full animate-bounce duration-1000"
        >
          <path
            d="M12 21.5C11.1716 21.5 10.5 20.8284 10.5 20C10.5 19.1716 11.1716 18.5 12 18.5C12.8284 18.5 13.5 19.1716 13.5 20C13.5 20.8284 12.8284 21.5 12 21.5Z"
            fill="#d32f2f"
          />
          <path
            d="M12 2C7.58172 2 4 5.58172 4 10C4 14.4183 7.58172 18 12 18C16.4183 18 20 14.4183 20 10C20 5.58172 16.4183 2 12 2ZM12 4C14.2091 4 16 5.79086 16 8C16 10.2091 14.2091 12 12 12C9.79086 12 8 10.2091 8 8C8 5.79086 9.79086 4 12 4Z"
            fill="#d32f2f"
          />
          <path
            d="M12 8C12.5523 8 13 7.55228 13 7C13 6.44772 12.5523 6 12 6C11.4477 6 11 6.44772 11 7C11 7.55228 11.4477 8 12 8Z"
            fill="white"
            className="animate-pulse"
          />
        </svg>
      </div>
      <div className="text-center space-y-2">
        <p className="text-[#d32f2f] dark:text-[#ff8a80] font-black brand-font text-3xl">
          Crafting Magic...
        </p>
        <p className="text-slate-500 dark:text-gray-600 text-sm font-bold uppercase tracking-widest">
          Chef May is hand-picking the spices
        </p>
      </div>
    </div>
  );
};
