
import React, { useState } from 'react';
import { IngredientsInput } from './ingredients-input';
import { SubmitButton } from './submit-button';
import { Sparkles } from 'lucide-react';

interface RecipeFormProps {
  onSubmit: (ingredients: string[]) => void;
  isLoading: boolean;
}

export const RecipeForm: React.FC<RecipeFormProps> = ({ onSubmit, isLoading }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ingredients = inputValue
      .split(/[,၊\n]/)
      .map(i => i.trim())
      .filter(i => i.length >= 2);
      
    if (ingredients.length > 0) {
      onSubmit(ingredients);
    }
  };

  const isInvalid = inputValue.trim().length < 3;

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-2xl shadow-red-900/5 border border-red-50 dark:border-red-900/20">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-[#e53935]" />
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">What's in your kitchen today?</h2>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 px-1">
            Ingredients (Separate by comma or newline)
          </label>
          <IngredientsInput 
            value={inputValue} 
            onChange={setInputValue} 
          />
        </div>

        <SubmitButton 
          isLoading={isLoading} 
          disabled={isInvalid} 
        />
        
        <p className="text-center text-xs text-gray-400 dark:text-gray-500">
          Tip: Chef May loves when you add both proteins and local Myanmar spices!
        </p>
      </div>
    </form>
  );
};
