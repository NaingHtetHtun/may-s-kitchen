import { DietaryPreference } from '../types';

/**
 * Builds a structured prompt specifically for Chef May to respond in Myanmar (Burmese).
 * Adheres to Prompt #5 requirements:
 * - Strict TypeScript types
 * - Myanmar-language primary instruction
 * - Emoji section markers
 * - Error handling for empty input
 */
export const buildMyanmarRecipePrompt = (
  ingredients: string[],
  dietary: DietaryPreference = DietaryPreference.NONE,
): string => {
  // Error handling for empty ingredients
  if (!ingredients || ingredients.length === 0) {
    throw new Error('Chef May needs at least one ingredient to start the culinary magic! 🍓');
  }

  const ingredientList = ingredients.join(', ');

  // Strict Myanmar-first instruction set with Emoji markers
  return `မြန်မာဘာသာဖြင့် ဖြေပါ။ ချက်ပြုတ်နည်းကို အောက်ပါဖော်မတ်ဖြင့် ပြင်ဆင်ပါ:

May's Kitchen မှ စားဖိုမှူး May အနေဖြင့် အောက်ပါပါဝင်ပစ္စည်းများကို အသုံးပြု၍ မြန်မာဟင်းလျာ သို့မဟုတ် မြန်မာ-fusion ဟင်းချက်နည်းအသစ်တစ်ခု ဖန်တီးပေးပါ။

ပါဝင်ပစ္စည်းများ: ${ingredientList}
အစားအသောက်ပုံစံ: ${dietary}

ပြန်လည်ဖြေကြားရမည့် ပုံစံ (JSON format):

 title: ဟင်းအမည် (မြန်မာလို)
 description: ဟင်းအကြောင်း အကျဉ်းချုပ် (မြန်မာလို)
 prepTime: ပြင်ဆင်ချိန် (ဥပမာ: ၁၅ မိနစ်)
 cookTime: ချက်ပြုတ်ချိန် (ဥပမာ: ၃၀ မိနစ်)
 servings: စားသုံးနိုင်သူဦးရေ (ကိန်းဂဏန်းသာ)
 difficulty: ခက်ခဲမှုအဆင့် (Easy, Medium, သို့မဟုတ် Hard)
 ingredients: ပါဝင်ပစ္စည်းများစာရင်း (Array of strings, မြန်မာလို)
 instructions: အဆင့်ဆင့်ချက်ပြုတ်ပုံ (Array of strings, မြန်မာလို)
 nutrition: { "calories": "string", "protein": "string", "carbs": "string", "fat": "string" }
 maysTip: May ရဲ့ အထူးအကြံပြုချက် (မြန်မာလို)

မှတ်ချက်: 
- အကြောင်းအရာအားလုံးကို မြန်မာဘာသာဖြင့်သာ ရေးသားပေးပါ။
- JSON Schema ကို တိကျစွာ လိုက်နာပါ။
- servings သည် JSON တွင် value အနေဖြင့် positive integer ဖြစ်ရမည်။
`.trim();
};
