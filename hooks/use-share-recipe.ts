import { useCallback } from 'react';
import { useToast } from './use-toast';
import { ParsedRecipe } from '../types/recipe';

export const useShareRecipe = () => {
  const { showToast } = useToast();

  const shareRecipe = useCallback(
    async (recipe: ParsedRecipe) => {
      const shareData = {
        title: `Check out this recipe: ${recipe.title}`,
        text: `Chef May just created an amazing recipe for ${recipe.title}!`,
        url: window.location.href,
      };

      try {
        if (navigator.share) {
          await navigator.share(shareData);
          showToast('Shared! May is proud 🍓', 'success');
        } else {
          await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
          showToast('Link copied for sharing! 🍓', 'success');
        }
      } catch (err) {
        console.log('Share cancelled or failed', err);
      }
    },
    [showToast],
  );

  return { shareRecipe };
};
