import { ParsedRecipe } from '../types/recipe';

type ParseResult = { success: true; data: ParsedRecipe } | { success: false; error: string };

/**
 * Parses the raw response from Gemini into a structured ParsedRecipe object.
 * Supports both JSON extraction and manual regex-based section splitting.
 */
export const parseGeminiResponse = (raw: string): ParseResult => {
  try {
    // 1. Try direct JSON parsing
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const data = JSON.parse(jsonMatch[0]);
      // Ensure required fields exist
      if (data.title && data.ingredients) {
        return {
          success: true,
          data: {
            ...data,
            sections: data.sections || [
              { name: 'Instructions', content: data.instructions?.join('\n') || '' },
            ],
          } as ParsedRecipe,
        };
      }
    }

    // 2. Fallback to Regex parsing if JSON fails or is incomplete
    const sections = [
      { key: 'title', regex: /(?:📌|Title:)\s*(.*?)(?:\n|$)/i },
      { key: 'description', regex: /(?:🔥|Description:)\s*([\s\S]*?)(?=(?:⏲️|PrepTime:)|$)/i },
      { key: 'prepTime', regex: /(?:⏲️|PrepTime:)\s*(.*?)(?:\n|$)/i },
      { key: 'cookTime', regex: /(?:🍳|CookTime:)\s*(.*?)(?:\n|$)/i },
      { key: 'servings', regex: /(?:👥|Servings:)\s*(\d+)/i },
      { key: 'maysTip', regex: /(?:🍓|May's Tip:)\s*([\s\S]*?)$/i },
    ];

    const result: any = {};
    sections.forEach((s) => {
      const match = raw.match(s.regex);
      result[s.key] = match ? match[1].trim() : '';
    });

    // Special handling for lists
    result.ingredients =
      Array.from(
        raw.matchAll(
          /(?:🥗|Ingredients:|ပါဝင်ပစ္စည်းများ:)\s*([\s\S]*?)(?=(?:📝|Instructions:|အဆင့်ဆင့်ချက်ပြုတ်ပုံ:)|$)/gi,
        ),
      ).map((m) =>
        m[1]
          .split('\n')
          .map((l) => l.replace(/^[•\-*]\s*/, '').trim())
          .filter(Boolean),
      )[0] || [];

    result.instructions =
      Array.from(
        raw.matchAll(
          /(?:📝|Instructions:|အဆင့်ဆင့်ချက်ပြုတ်ပုံ:)\s*([\s\S]*?)(?=(?:📊|Nutrition:|🍓|May's Tip:)|$)/gi,
        ),
      ).map((m) =>
        m[1]
          .split('\n')
          .map((l) => l.replace(/^\d+\.\s*/, '').trim())
          .filter(Boolean),
      )[0] || [];

    if (!result.title) throw new Error('Could not find recipe title');

    return {
      success: true,
      data: {
        ...result,
        servings: parseInt(result.servings) || 2,
        difficulty: 'Medium', // Default
        sections: [{ name: 'Instructions', content: result.instructions.join('\n') }],
        nutrition: {
          calories: 'N/A',
          protein: 'N/A',
          carbs: 'N/A',
          fat: 'N/A',
        },
      } as ParsedRecipe,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown parsing error',
    };
  }
};
