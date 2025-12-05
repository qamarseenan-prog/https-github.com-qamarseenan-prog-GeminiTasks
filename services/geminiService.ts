import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const suggestSubtasks = async (taskDescription: string): Promise<string[]> => {
  if (!apiKey) {
    console.warn("No API Key found provided.");
    return ["Ensure API Key is set to use AI features", "Check environment variables"];
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Break down the following task into 3-5 concise, actionable sub-tasks: "${taskDescription}". Return strictly a list of strings.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    const data = JSON.parse(text) as string[];
    return data;
  } catch (error) {
    console.error("Error generating subtasks:", error);
    return [];
  }
};