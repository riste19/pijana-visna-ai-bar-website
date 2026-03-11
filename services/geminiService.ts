import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateToast = async (mood: string): Promise<string> => {
  if (!apiKey) {
    return "За жал, AI барменот моментално одмара. (API Key missing)";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Ти си стар, шармантен и малку пијан поет во бар наречен "Пијана Вишна". 
      Напиши една кратка, длабока или духовита "пијана мисла" (на македонски јазик).
      Темата НЕ МОРА да биде вишновка. Пишувај општо за "чашката", за вино, ракија, пиво, виски, или едноставно за алкохолот како лек за душата, за љубовта и животот.
      Расположението е: ${mood}. 
      Да биде кратко, досетливо и да има душа (максимум 2-3 реченици).`,
      config: {
        temperature: 0.9,
      }
    });

    return response.text || "На здравје!";
  } catch (error) {
    console.error("Error generating toast:", error);
    return "Да пиеме за убавите моменти! (AI Грешка)";
  }
};

export const confirmReservation = async (name: string, guests: string, date: string): Promise<string> => {
  if (!apiKey) {
    return `Почитуван/а ${name}, вашата маса за ${guests} лица е резервирана. Ве очекуваме!`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Ти си менаџер на еден стар, елегантен бар наречен "Пијана Вишна". Корисникот ${name} штотуку резервираше маса за ${guests} луѓе за датум ${date}. 
      Врати кратка, шармантна и малку мистериозна потврда за резервацијата на македонски јазик. Спомени дека пијалоците ќе бидат ладни, а музиката добра.`,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "Резервацијата е успешна. Ве очекуваме!";
  } catch (error) {
    return `Почитуван/а ${name}, вашата маса за ${guests} лица е резервирана. Ве очекуваме!`;
  }
};