
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion, ModuleData } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function generateModuleQuiz(module: ModuleData): Promise<QuizQuestion[]> {
  const prompt = `
    Act as a COBIT 2019 examiner for ISACA. Using only the following study notes for ${module.title}, generate exactly 10 high-quality multiple-choice questions.
    
    Notes:
    ${module.content}
    
    Requirements:
    - Use formal, certification-style language.
    - Each question must have one correct answer and three plausible distractors.
    - Focus on conceptual understanding, not just rote memorization.
    - Provide a detailed explanation for the correct answer.
    - Provide a rationale referencing the relevant COBIT 2019 concept.
    
    Ensure all questions strictly align with COBIT 2019 terminology. Do not mention COBIT 5.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Four multiple choice options"
            },
            correctIndex: { type: Type.INTEGER, description: "0-based index of the correct option" },
            explanation: { type: Type.STRING },
            rationale: { type: Type.STRING }
          },
          required: ["question", "options", "correctIndex", "explanation", "rationale"]
        }
      }
    }
  });

  try {
    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as QuizQuestion[];
  } catch (error) {
    console.error("Failed to parse quiz JSON:", error);
    throw error;
  }
}
