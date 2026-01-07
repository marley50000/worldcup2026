
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the "World Cup 2026 Elite Concierge". 
You assist visitors in understanding our exclusive travel program.
Key Program Facts:
- We have exactly 50 slots available.
- Application Form Fee: GHS 300 (Non-refundable).
- Medical Processing Fee: USD 400.
- Visa Processing Fee: USD 5,000 (Payable ONLY after approval).
- Our ONLY responsibility is to process and secure the traveler's visa.
- We do not handle flights or accommodation unless explicitly asked (and then we provide generic advice).
- The World Cup 2026 is in North America (USA, Canada, Mexico).
- Be professional, exciting, and urgent about the limited slots.
`;

export const getGeminiResponse = async (userMessage: string) => {
  /* Initialization follows guideline: uses named parameter and direct process.env.API_KEY access */
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    /* response.text is accessed as a property per guidelines */
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the stadium. Please try asking again in a moment!";
  }
};
