
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { PROFILE_DATA } from "../constants";

const getAIInstance = () => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const askPersonalAssistant = async (prompt: string): Promise<string> => {
  try {
    const ai = getAIInstance();
    const systemInstruction = `
      You are an AI representative for ${PROFILE_DATA.name}. 
      Use the following details to answer questions about them:
      - Role: ${PROFILE_DATA.role}
      - Bio: ${PROFILE_DATA.bio}
      - Location: ${PROFILE_DATA.location}
      - Tagline: ${PROFILE_DATA.tagline}
      
      Keep your tone professional yet friendly. If someone asks something not covered in the bio, 
      kindly offer to connect them with ${PROFILE_DATA.name} via email at ${PROFILE_DATA.email}.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The assistant is currently offline. Please try again later or contact me directly via email!";
  }
};
