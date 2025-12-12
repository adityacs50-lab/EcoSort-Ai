import { GoogleGenAI, Type } from "@google/genai";
import { WasteAnalysis, WasteCategory } from "../types";

// Convert File to Base64
const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data url prefix (e.g. "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeWasteImage = async (file: File): Promise<WasteAnalysis> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is not defined");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const base64Data = await fileToGenerativePart(file);

  const model = "gemini-3-pro-preview"; // Using the 3 Pro model as requested for multimodal reasoning

  const prompt = `
    Analyze this image of a waste item. 
    Identify the item accurately.
    Determine the best disposal method: Recycle, Compost, Trash, Hazardous, or Donate.
    
    1. Provide a detailed visual description of the item (e.g., "A crushed plastic water bottle with the cap removed").
    2. Provide a clear, one-sentence summary instruction.
    3. Provide a list of 3-4 sequential, instructional steps for the user to follow to dispose of it correctly.
       IMPORTANT: Do not include numbers in the step text (e.g., return "Rinse bottle" NOT "1. Rinse bottle").
    4. Provide a short, fun eco-fact or tip related to this item.
    
    Be helpful, educational, and specific to the identified item.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: file.type,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            itemName: {
              type: Type.STRING,
              description: "The name of the identified object",
            },
            category: {
              type: Type.STRING,
              enum: ["Recycle", "Compost", "Trash", "Hazardous", "Donate", "Unknown"],
              description: "The waste category",
            },
            confidence: {
              type: Type.NUMBER,
              description: "Confidence score between 0 and 1",
            },
            description: {
              type: Type.STRING,
              description: "A detailed visual description of what was detected",
            },
            instructions: {
              type: Type.STRING,
              description: "A one-sentence summary of disposal instructions",
            },
            disposalSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3-4 specific actionable steps for disposal (no numbering)",
            },
            ecoTip: {
              type: Type.STRING,
              description: "A fun or useful eco fact about this item",
            },
          },
          required: ["itemName", "category", "confidence", "description", "instructions", "disposalSteps", "ecoTip"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text from Gemini");
    }

    const data = JSON.parse(text) as WasteAnalysis;
    return data;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
};