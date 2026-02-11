import React, { useState } from 'react';
import { Timer, Users, Volume2, Sparkles, ChefHat, History } from 'lucide-react';
import { speakText } from '../services/ai';
import { RecipeForm } from '../components/form/recipe-form';
import { LoadingSpinner } from '../components/ui/loading-spinner';
import { ErrorBoundary } from '../components/ui/error-boundary';
import { RecipeCard } from '../components/recipe/recipe-card';
import { RecipeHeader } from '../components/recipe/recipe-header';
import { IngredientsList } from '../components/recipe/ingredients-list';
import { Instructions } from '../components/recipe/instructions';
import { TipsSection } from '../components/recipe/tips-section';
import { ActionBar } from '../components/recipe/action-bar';
import { HistoryModal } from '../components/history/history-modal';
import { useRecipeGeneration } from '../hooks/use-recipe-generation';
import { useCopyRecipe } from '../hooks/use-copy-recipe';
import { trackEvent } from '../lib/analytics';

export const HomePage: React.FC = () => {
  const [activeRecipe, setActiveRecipe] = useState<any>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const mutation = useRecipeGeneration();
  const { copyRecipe } = useCopyRecipe();

  const handleGenerate = async (ingredients: string[]) => {
    const result = await mutation.mutateAsync(ingredients);
    setActiveRecipe(result);
    trackEvent('recipe_generated', {
      ingredients_count: ingredients.length,
    });
  };

  const handleSelectHistory = (item: any) => {
    setActiveRecipe({
      recipe: item.recipe,
      imageUrl: item.imageUrl || null,
    });
  };

  const recipe = activeRecipe?.recipe;
  const imageUrl = activeRecipe?.imageUrl;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24" id="main-content">
      <div className="flex justify-center mb-12 text-center w-full">
        <button
          onClick={() => setIsHistoryOpen(true)}
          className="flex items-center gap-2 px-8 py-3 rounded-full bg-white dark:bg-[#2d0a0a] border border-[#ffcdd2] dark:border-[#4a0e0e] shadow-lg text-sm font-black uppercase tracking-widest text-[#d32f2f] dark:text-[#ff8a80] hover:scale-105 transition-all mx-auto"
        >
          <History className="w-4 h-4" />
          Culinary Archives
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <RecipeForm onSubmit={handleGenerate} isLoading={mutation.isPending} />

          {mutation.isError && (
            <div className="mt-6 p-5 bg-slate-50 dark:bg-[#2d0a0a] border border-[#ffcdd2] dark:border-[#4a0e0e] rounded-3xl text-[#d32f2f] dark:text-[#ff8a80] text-sm font-bold flex items-center gap-4 animate-shake">
              <span className="text-2xl">🍓</span>
              {mutation.error.message}
            </div>
          )}

          <div className="mt-10 bg-gradient-to-br from-white to-slate-50 dark:from-[#2d0a0a] dark:to-[#1a0505] rounded-[3rem] p-10 border border-[#ffcdd2] dark:border-[#4a0e0e] flex flex-col sm:flex-row items-center gap-8 relative overflow-hidden group shadow-2xl">
            <div className="w-24 h-24 bg-white dark:bg-[#1a0505] rounded-full flex items-center justify-center shadow-xl relative z-10 p-1 border-4 border-[#ffcdd2] dark:border-[#4a0e0e]">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=May&backgroundColor=ffdfbf"
                className="w-full h-full rounded-full object-cover"
                alt="Chef May"
              />
            </div>
            <div className="relative z-10 text-center sm:text-left">
              <p className="text-[10px] font-black text-[#e53935] dark:text-[#ff5252] uppercase tracking-[0.2em] mb-2">
                May's Secret Ingredient
              </p>
              <p className="text-slate-700 dark:text-gray-300 italic leading-relaxed text-lg font-medium">
                "Innovation starts with a single strawberry and a lot of courage."
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ErrorBoundary>
            {mutation.isPending && (
              <div className="h-full min-h-[600px] flex items-center justify-center bg-white/70 dark:bg-[#2d0a0a]/50 backdrop-blur-sm rounded-[4rem] border border-[#ffcdd2] dark:border-[#4a0e0e] shadow-inner">
                <LoadingSpinner />
              </div>
            )}
            {!recipe && !mutation.isPending && (
              <div className="h-full min-h-[600px] flex flex-col items-center justify-center text-center p-12 bg-white/60 dark:bg-[#2d0a0a]/20 backdrop-blur-sm rounded-[4rem] border-4 border-dashed border-[#ffcdd2] dark:border-[#4a0e0e]">
                <div className="w-40 h-40 bg-slate-50 dark:bg-[#2d0a0a] rounded-full flex items-center justify-center mb-10 shadow-2xl float-animation border border-[#ffcdd2] dark:border-[#4a0e0e]">
                  <ChefHat className="w-20 h-20 text-[#e53935]/30 dark:text-[#ff8a80]/20" />
                </div>
                <h3 className="text-4xl font-black text-slate-900 dark:text-white mb-6">
                  The Stove is Cold!
                </h3>
                <p className="text-slate-600 dark:text-gray-400 max-w-sm text-xl leading-relaxed">
                  Feed Chef May your ingredients to ignite the culinary magic. 🍓
                </p>
              </div>
            )}
            {recipe && (
              <RecipeCard className="animate-in fade-in zoom-in-95 duration-700">
                {imageUrl && (
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={imageUrl}
                      alt={recipe.title}
                      className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-[2s]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
                      <div className="max-w-[75%]">
                        <RecipeHeader title={recipe.title} />
                        <div className="flex flex-wrap gap-4 mt-6">
                          <span className="flex items-center gap-2 bg-[#d32f2f]/80 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white/20 text-white text-xs font-black uppercase tracking-widest">
                            <Timer className="w-4 h-4" /> {recipe.prepTime}
                          </span>
                          <span className="flex items-center gap-2 bg-[#ff5252]/80 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white/20 text-white text-xs font-black uppercase tracking-widest">
                            <Users className="w-4 h-4" /> {recipe.servings} GUESTS
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => speakText(recipe?.description || '')}
                        className="p-5 bg-white/10 backdrop-blur-2xl rounded-3xl text-white hover:bg-[#d32f2f] hover:scale-110 transition-all border border-white/20 shadow-2xl"
                      >
                        <Volume2 className="w-7 h-7" />
                      </button>
                    </div>
                  </div>
                )}
                <div className="p-10 sm:p-16 space-y-16">
                  <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
                    <p className="text-2xl text-slate-700 dark:text-gray-300 leading-relaxed italic border-l-8 border-[#d32f2f] pl-10 py-4 flex-grow bg-slate-50/70 dark:bg-[#1a0505]/30 rounded-r-3xl">
                      {recipe.description}
                    </p>
                    <div className="flex items-center gap-4 shrink-0">
                      <ActionBar recipeTitle={recipe.title} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                    {[
                      {
                        label: 'Calories',
                        val: recipe.nutrition.calories,
                      },
                      {
                        label: 'Protein',
                        val: recipe.nutrition.protein,
                      },
                      {
                        label: 'Carbs',
                        val: recipe.nutrition.carbs,
                      },
                      {
                        label: 'Fat',
                        val: recipe.nutrition.fat,
                      },
                    ].map((stat, i) => (
                      <div
                        key={i}
                        className="bg-slate-50 dark:bg-[#2d0a0a] p-8 rounded-[2.5rem] text-center border-2 border-[#ffcdd2] dark:border-[#4a0e0e] hover:border-[#d32f2f] transition-all group shadow-sm"
                      >
                        <p className="text-[10px] uppercase font-black text-slate-500 dark:text-gray-600 tracking-widest mb-2">
                          {stat.label}
                        </p>
                        <p className="text-2xl font-black text-[#d32f2f] dark:text-[#ff8a80]">
                          {stat.val}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-20">
                    <IngredientsList ingredients={recipe.ingredients} />
                    <Instructions instructions={recipe.instructions} />
                  </div>

                  <TipsSection tip={recipe.maysTip} />
                </div>
              </RecipeCard>
            )}
          </ErrorBoundary>
        </div>
      </div>
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        onSelect={handleSelectHistory}
      />
    </div>
  );
};
