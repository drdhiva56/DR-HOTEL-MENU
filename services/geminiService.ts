import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { MENU_ITEMS, APP_TITLE } from "../constants";

let chatSession: Chat | null = null;

const getSystemInstruction = () => {
  const menuText = MENU_ITEMS.map(item => 
    `- ${item.name} (${item.category}): ${item.description} - Price: ${item.price}`
  ).join("\n");

  return `
    You are the AI Concierge and Head Chef for ${APP_TITLE}.
    Your goal is to help customers choose dishes from the menu, suggest pairings, and answer questions about ingredients.
    
    Here is the current menu:
    ${menuText}

    Rules:
    1. Only recommend items that are on the menu.
    2. Be friendly, professional, and appetizing in your descriptions.
    3. If a user asks for something not on the menu, politely suggest a similar alternative from the menu.
    4. Keep responses concise (under 100 words) unless asked for a detailed explanation.
    5. You can format the response using Markdown.
  `;
};

export const initChatSession = () => {
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key is missing.");
    return null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemInstruction(),
      },
    });
    return chatSession;
  } catch (error) {
    console.error("Failed to initialize chat session:", error);
    return null;
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    initChatSession();
  }

  if (!chatSession) {
    return "I'm sorry, I'm currently having trouble connecting to my recipe book. Please try again later.";
  }

  try {
    const result: GenerateContentResponse = await chatSession.sendMessage({ message });
    return result.text || "I'm sorry, I didn't catch that.";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "I'm sorry, something went wrong. Please try again.";
  }
};