
import { GoogleGenAI } from "@google/genai";
import { ExplanationRequest } from "../types";

export const explainCode = async (req: ExplanationRequest): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    You are an expert computer science tutor specializing in clear, intuitive explanations for ${req.level} students.
    
    Please explain the following ${req.language} code:
    
    \`\`\`${req.language.toLowerCase()}
    ${req.code}
    \`\`\`
    
    Your explanation should include:
    1. **High-Level Purpose**: What does this code do in plain English?
    2. **Line-by-Line Breakdown**: Explain exactly what each line (or block) does. Use analogies if it helps.
    3. **Key Concepts**: Mention important CS concepts used (e.g., loops, recursion, closures, Big O if relevant).
    4. **Potential Issues**: Are there any bugs or edge cases a beginner should watch out for?
    
    Format the response using Markdown for readability. Use bolding and lists.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
      }
    });

    return response.text || "I'm sorry, I couldn't generate an explanation for this code.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to connect to the AI service. Please try again.");
  }
};
