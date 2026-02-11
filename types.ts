export interface Recipe {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  nutrition: {
    calories: string;
    protein: string;
    carbs: string;
    fat: string;
  };
  maysTip: string;
}

export interface GenerationState {
  isGenerating: boolean;
  error: string | null;
  recipe: Recipe | null;
  imageUrl: string | null;
}

export enum DietaryPreference {
  VEGETARIAN = 'Vegetarian',
  VEGAN = 'Vegan',
  GLUTEN_FREE = 'Gluten-Free',
  KETO = 'Keto',
  PALEO = 'Paleo',
  NONE = 'None',
}
