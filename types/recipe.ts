
export interface IngredientInput {
  id: string;
  name: string;
  amount?: string;
}

export interface RecipeSection {
  name: string;
  content: string;
}

export interface ParsedRecipe {
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  ingredients: string[];
  instructions: string[];
  sections: RecipeSection[];
  nutrition: {
    calories: string;
    protein: string;
    carbs: string;
    fat: string;
  };
  maysTip: string;
}

export interface HistoryItem {
  id: string;
  timestamp: Date;
  ingredients: string[];
  recipe: ParsedRecipe;
  imageUrl?: string;
}
