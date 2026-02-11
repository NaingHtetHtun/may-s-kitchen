import { useCallback } from 'react';
import { useToast } from './use-toast';
import { ParsedRecipe } from '../types/recipe';

export const useCopyRecipe = () => {
  const { copySuccess } = useToast();

  const copyRecipe = useCallback(
    (recipe: ParsedRecipe) => {
      const text = `
🌟 ${recipe.title} 🌟

${recipe.description}

🛒 Ingredients:
${recipe.ingredients.map((i) => `- ${i}`).join('\n')}

👨‍🍳 Instructions:
${recipe.instructions.map((step, idx) => `${idx + 1}. ${step}`).join('\n')}

🍓 May's Tip: ${recipe.maysTip}

Shared from May's Kitchen
    `.trim();

      navigator.clipboard
        .writeText(text)
        .then(() => {
          copySuccess();
        })
        .catch((err) => {
          console.error('Failed to copy: ', err);
        });
    },
    [copySuccess],
  );

  return { copyRecipe };
};
