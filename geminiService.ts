
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getEncouragement = async (gameType: string, isCorrect: boolean, lang: 'en' | 'ar') => {
  try {
    const prompt = `You are a friendly cartoon robot guide for a 6-year-old math app. 
    The child just ${isCorrect ? 'CORRECTLY' : 'INCORRECTLY'} answered a ${gameType} question. 
    
    If CORRECT: Give a short, super enthusiastic "Hooray" style message. 
    If INCORRECT: Give a gentle, supportive "Try again" or "Don't give up" message. 
    
    Rules:
    - Language: ${lang === 'ar' ? 'Arabic' : 'English'}. 
    - Tone: Enthusiastic if correct, gentle and encouraging if wrong.
    - Length: Exactly one very short sentence.
    - Audience: 6-year-old child.
    - No negative words, just encouragement.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        maxOutputTokens: 60,
        temperature: 0.8,
      }
    });

    return response.text?.trim() || (isCorrect 
      ? (lang === 'ar' ? "أحسنت!" : "Great job!") 
      : (lang === 'ar' ? "حاول مرة أخرى، أنت تستطيع!" : "Try again, you can do it!"));
  } catch (error) {
    return isCorrect 
      ? (lang === 'ar' ? "أحسنت يا بطل!" : "Way to go!") 
      : (lang === 'ar' ? "لا بأس، جرب مرة ثانية!" : "It's okay, try again!");
  }
};

export const getMathTip = async (problem: string, lang: 'en' | 'ar') => {
  try {
    const prompt = `Explain how to solve "${problem}" to a 6-year-old child in ${lang === 'ar' ? 'Arabic' : 'English'}. 
    Use a friendly, simple tone. One short paragraph.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        maxOutputTokens: 100,
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    return null;
  }
};
