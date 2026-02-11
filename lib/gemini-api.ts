import { GoogleGenAI, Type } from '@google/genai';
import { ParsedRecipe } from '../types/recipe';
import { buildMyanmarRecipePrompt } from './prompt-builder';
import { getGeminiApiKey } from './env';

export type Result<T> = { success: true; data: T } | { success: false; error: string };

const MAX_RETRIES = 2;
const TIMEOUT_MS = 15000;

export async function fetchRecipe(ingredients: string[]): Promise<Result<ParsedRecipe>> {
  let attempt = 0;

  while (attempt <= MAX_RETRIES) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);
    console.log(getGeminiApiKey());
    try {
      const ai = new GoogleGenAI({ apiKey: getGeminiApiKey() });
      const prompt = buildMyanmarRecipePrompt(ingredients);

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              ingredients: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              instructions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              prepTime: { type: Type.STRING },
              cookTime: { type: Type.STRING },
              servings: { type: Type.NUMBER },
              difficulty: { type: Type.STRING },
              nutrition: {
                type: Type.OBJECT,
                properties: {
                  calories: { type: Type.STRING },
                  protein: { type: Type.STRING },
                  carbs: { type: Type.STRING },
                  fat: { type: Type.STRING },
                },
              },
              maysTip: { type: Type.STRING },
            },
            required: [
              'title',
              'description',
              'ingredients',
              'instructions',
              'prepTime',
              'cookTime',
              'servings',
              'difficulty',
              'nutrition',
              'maysTip',
            ],
          },
        },
      });

      clearTimeout(timeoutId);

      const text = response.text?.trim();
      if (!text) throw new Error('Empty response from Chef May.');

      const data = JSON.parse(text) as ParsedRecipe;
      return { success: true, data };
    } catch (err: unknown) {
      clearTimeout(timeoutId);
      const error = err instanceof Error ? err : new Error('Unknown error');
      if (error.name === 'AbortError') {
        console.warn(`Attempt ${attempt + 1} timed out.`);
      } else {
        console.error(`Attempt ${attempt + 1} failed:`, error);
      }

      attempt++;
      if (attempt > MAX_RETRIES) {
        return {
          success: false,
          error:
            error.name === 'AbortError'
              ? 'May is taking too long in the kitchen (Timeout).'
              : error.message,
        };
      }
      // Wait before retry
      await new Promise((res) => setTimeout(res, 1000 * attempt));
    }
  }

  return { success: false, error: 'Chef May is currently unavailable.' };
}
