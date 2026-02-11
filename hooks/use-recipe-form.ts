import { useForm } from '@tanstack/react-form';
import { z } from 'zod';

const schema = z.object({
  ingredients: z
    .string()
    .min(3, 'Please add more ingredients (at least 3 characters)')
    .max(300, "Too many ingredients! May's kitchen is full."),
});

interface UseRecipeFormProps {
  onSubmit: (ingredients: string[]) => void;
  isLoading: boolean;
}

export const useRecipeForm = ({ onSubmit, isLoading }: UseRecipeFormProps) => {
  return useForm({
    defaultValues: {
      ingredients: '',
    },
    validators: {
      onChange: ({ value }) => {
        const result = schema.safeParse(value);
        if (result.success) return undefined;
        return result.error.issues[0]?.message ?? 'Invalid value';
      },
    },
    onSubmit: async ({ value }) => {
      if (isLoading) return;

      const parsedIngredients = value.ingredients
        .split(/[,၊\n]/)
        .map((i) => i.trim())
        .filter((i) => i.length >= 2);

      // Remove duplicates and explicitly type as string[] to satisfy TS compiler and prevent unknown[] inference
      const uniqueIngredients: string[] = Array.from(new Set(parsedIngredients));

      if (uniqueIngredients.length > 0) {
        onSubmit(uniqueIngredients);
      }
    },
  });
};
