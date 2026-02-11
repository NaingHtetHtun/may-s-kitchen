export function getGeminiApiKey(): string {
  const env = import.meta.env;
  const key =
    env.VITE_GEMINI_API_KEY ??
    env.GEMINI_API_KEY ??
    env.API_KEY;

  if (!key) {
    throw new Error("Missing Gemini API key. Set VITE_GEMINI_API_KEY in .env.local.");
  }

  return key;
}

export function isImageGenerationDisabled(): boolean {
  const env = import.meta.env;
  const raw =
    env.VITE_DISABLE_IMAGE_GEN ??
    env.DISABLE_IMAGE_GEN;

  if (!raw) return false;
  return raw.toString().toLowerCase() === "true";
}
