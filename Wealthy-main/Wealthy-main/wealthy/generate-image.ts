import { GoogleGenAI } from "@google/genai";
import fs from "fs";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generate() {
  console.log("Generating image...");
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: 'A clean, minimalist vector illustration icon of a stylized man. The figure is depicted in a full-body, confident forward-walking pose in three-quarter profile. He is wearing a sharp, tailored black overcoat, a dark business suit, a crisp white collar, and a subtle dark tie. The illustration is composed of precise, bold lines with solid black fills for the coat and suitcase, focusing on form over excessive detail. He holds a sleek black executive suitcase confidently in his right hand. The entire icon is centered on a seamless, pure white background. The pose is dynamic, professional, and progressive.',
        },
      ],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      const base64Data = part.inlineData.data;
      fs.writeFileSync('public/businessman.png', Buffer.from(base64Data, 'base64'));
      console.log('Image saved to public/businessman.png');
    }
  }
}

generate().catch(console.error);
