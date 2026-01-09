
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateNewsSummaries = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Genera 3 noticias breves y emocionantes sobre el tema: ${topic}. 
      Enfócate en un tono periodístico dinámico para una audiencia joven.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              category: { type: Type.STRING }
            },
            required: ["id", "title", "summary", "category"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching news from Gemini:", error);
    return [];
  }
};

export const chatWithProducer = async (userMessage: string) => {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: 'Eres el productor ejecutivo de una cadena de televisión moderna llamada LiveStream Hub. Tu tono es profesional, enérgico y siempre atento a lo que la audiencia quiere. Responde en español sobre temas de programación, deportes, el top 10 musical o la liga de freestyle Bellator.',
    },
  });
  
  const response = await chat.sendMessage({ message: userMessage });
  return response.text;
};
