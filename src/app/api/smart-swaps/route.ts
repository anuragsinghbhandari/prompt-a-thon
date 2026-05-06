import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { biometrics, restaurant } = data;

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "your_gemini_api_key_here") {
      // Mock Swap Response
      return NextResponse.json({
        swaps: [
          {
            originalItem: "Burger",
            recommendedSwap: "Grilled Chicken Salad",
            reason: "Based on your elevated stress levels (HRV 45ms), a lighter meal will aid digestion and improve recovery.",
            confidenceScore: 0.92
          }
        ]
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `
      You are an elite AI nutritionist.
      User context: Steps: ${biometrics.steps}, Sleep: ${biometrics.sleepHours}h, HRV: ${biometrics.hrv}ms.
      Restaurant: ${restaurant.name}. Menu keywords: ${restaurant.menuKeywords.join(", ")}.
      Suggest 1-3 highly personalized smart swaps from this menu based on the user's biometrics.
      Return strictly as JSON matching this structure:
      {
        "swaps": [
          {
            "originalItem": "string",
            "recommendedSwap": "string",
            "reason": "string",
            "confidenceScore": number (0-1)
          }
        ]
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const resultText = response.text || "{}";
    const parsed = JSON.parse(resultText);

    return NextResponse.json(parsed);

  } catch (error) {
    console.error("Smart swap error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
