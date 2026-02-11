
import { GenerateContentResponse } from "@google/genai";

export interface GeminiRequest {
  prompt: string;
  ingredients: string[];
  dietaryPreference?: string;
  language: 'myanmar' | 'english';
}

export interface GeminiResponse {
  data: GenerateContentResponse;
  usageMetadata?: {
    promptTokenCount: number;
    candidatesTokenCount: number;
    totalTokenCount: number;
  };
}

export interface ApiError {
  code: number;
  message: string;
  status: string;
  details?: string;
}

// Validation constraint: Ensure responses prioritize Myanmar language when requested
export type MyanmarResponse = string; 
