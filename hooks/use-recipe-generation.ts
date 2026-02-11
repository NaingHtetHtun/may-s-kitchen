
import { useMutation } from '@tanstack/react-query';
import { fetchRecipe } from '../lib/gemini-api';
import { generateRecipeImage } from '../services/ai';
import { useHistory } from '../context/HistoryContext';
import { useToast } from './use-toast';
import { ParsedRecipe } from '../types/recipe';

export const useRecipeGeneration = () => {
  const { dispatch } = useHistory();
  const { apiError } = useToast();

  return useMutation({
    mutationFn: async (ingredients: string[]) => {
      const recipeResult = await fetchRecipe(ingredients);
      // Use explicit comparison to 'false' to ensure proper TypeScript narrowing for discriminated union
      if (recipeResult.success === false) {
        throw new Error(recipeResult.error);
      }

      const imageUrl = await generateRecipeImage(recipeResult.data.title);
      
      return {
        recipe: recipeResult.data,
        imageUrl,
        ingredients
      };
    },
    onSuccess: (data) => {
      dispatch({
        type: 'ADD_HISTORY',
        payload: {
          id: Math.random().toString(36).substring(7),
          timestamp: new Date(),
          ingredients: data.ingredients,
          recipe: {
            ...data.recipe,
            sections: [{ name: "Instructions", content: data.recipe.instructions.join('\n') }]
          },
          imageUrl: data.imageUrl
        }
      });
    },
    onError: (error: Error) => {
      apiError(error.message);
    }
  });
};
