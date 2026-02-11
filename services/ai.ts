import { GoogleGenAI, Type, Modality } from '@google/genai';
import { Recipe, DietaryPreference } from '../types';
import { buildMyanmarRecipePrompt } from '../lib/prompt-builder';
import { getGeminiApiKey, isImageGenerationDisabled } from '../lib/env';

export const generateRecipe = async (ingredients: string[], dietary: string): Promise<Recipe> => {
  const ai = new GoogleGenAI({ apiKey: getGeminiApiKey() });
  // Unified prompt builder for Myanmar language support
  const prompt = buildMyanmarRecipePrompt(ingredients, dietary as DietaryPreference);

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
          ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
          instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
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
            required: ['calories', 'protein', 'carbs', 'fat'],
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

  const text = response.text?.trim() || '{}';
  return JSON.parse(text);
};

export const generateRecipeImage = async (recipeTitle: string): Promise<string> => {
  if (isImageGenerationDisabled()) {
    return 'https://picsum.photos/800/600';
  }

  const ai = new GoogleGenAI({ apiKey: getGeminiApiKey() });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `A high-resolution, professional food photography shot of ${recipeTitle}. Beautiful lighting, strawberry-red accents in the background, elegant presentation.`,
          },
        ],
      },
    });

    const parts = response.candidates?.[0]?.content?.parts || [];
    for (const part of parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (err: unknown) {
    const error = err instanceof Error ? err : new Error('Unknown error');
    if (error.message.includes('RESOURCE_EXHAUSTED') || error.message.includes('Quota')) {
      return 'https://picsum.photos/800/600';
    }
  }
  return 'https://picsum.photos/800/600';
};

function decodeBase64(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const speakText = async (text: string): Promise<void> => {
  const ai = new GoogleGenAI({ apiKey: getGeminiApiKey() });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-preview-tts',
    contents: [{ parts: [{ text: `May says cheerfully: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) return;

  type WindowWithWebkitAudioContext = Window & { webkitAudioContext?: typeof AudioContext };
  const AudioContextCtor =
    window.AudioContext || (window as WindowWithWebkitAudioContext).webkitAudioContext;

  if (!AudioContextCtor) return;

  const audioCtx = new AudioContextCtor({ sampleRate: 24000 });

  const audioBuffer = await decodeAudioData(decodeBase64(base64Audio), audioCtx, 24000, 1);

  const source = audioCtx.createBufferSource();
  source.buffer = audioBuffer;
  source.connect(audioCtx.destination);
  source.start();
};
