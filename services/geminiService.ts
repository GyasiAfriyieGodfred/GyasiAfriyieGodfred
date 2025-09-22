import { GoogleGenAI } from "@google/genai";
import { Relation } from '../types';

// FIX: Refactored to align with @google/genai coding guidelines.
// The API key is sourced directly from process.env. A check is performed inside
// generateBirthdayMessage to provide a graceful fallback.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBirthdayMessage = async (name: string, relation: Relation): Promise<string> => {
  if (!process.env.API_KEY) {
    console.error("Gemini API key not found. Please set the API_KEY environment variable.");
    return `Happy Birthday, ${name}! Wishing you a fantastic day.`;
  }
  
  const prompt = `Create a short, warm, and friendly birthday message for my ${relation.toLowerCase()}, ${name}. Keep it under 200 characters. Do not include my name, just write the message itself.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 },
        temperature: 0.8,
      }
    });

    const text = response.text.trim();
    if (text) {
      return text;
    } else {
      // Fallback message
      return `Happy Birthday, ${name}! Wishing you all the best on your special day.`;
    }
  } catch (error) {
    console.error("Error generating message with Gemini:", error);
    // Return a smart template as a fallback
    return `Happy Birthday, ${name}! Hope you have a wonderful day filled with joy and laughter.`;
  }
};
