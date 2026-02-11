import React from 'react';

interface IngredientsListProps {
  ingredients: string[];
}

export const IngredientsList: React.FC<IngredientsListProps> = ({ ingredients }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
        <div className="w-2 h-8 bg-gradient-to-b from-[#e53935] to-[#d32f2f] rounded-full" />
        လိုအပ်သောပစ္စည်းများ (Ingredients)
      </h3>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
        {ingredients.map((ing, idx) => (
          <li key={idx} className="flex items-start gap-3 text-slate-700 dark:text-gray-300 group">
            <div className="mt-1 shrink-0">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#d32f2f] group-hover:scale-110 transition-transform"
              >
                <path
                  d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                  fill="currentColor"
                  fillOpacity="0.1"
                />
                <path
                  d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z"
                  fill="currentColor"
                />
                <circle cx="12" cy="9" r="1" fill="white" />
              </svg>
            </div>
            <span className="text-base leading-snug">{ing}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
