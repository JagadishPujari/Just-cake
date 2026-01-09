
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS, BUSINESS_DETAILS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCakeRecommendation = async (userMessage: string) => {
  try {
    const productContext = PRODUCTS.map(p => `${p.name} (Category: ${p.category}, Price: ₹${p.price})`).join(', ');
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: `You are the expert baker and assistant for "Just Cakes" located in Bengaluru. 
        Our details: ${BUSINESS_DETAILS.address}, Phone: ${BUSINESS_DETAILS.phone}. 
        Our current menu: ${productContext}. 
        Be polite, elegant, and helpful. Suggest specific cakes from our menu based on user preferences. 
        Keep responses concise (max 3 sentences). If they ask for something not on the menu, mention we do custom orders and they should call us.`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a little trouble thinking right now. Please call us directly for recommendations!";
  }
};
