import { GoogleGenAI } from "@google/genai";
import { ApiResponse, MarketItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchLiveMarketData = async (): Promise<ApiResponse> => {
  const model = "gemini-2.5-flash";
  
  const prompt = `
    Find the absolute latest real-time market prices in Iran (Free Market) for the following assets. 
    Return the prices in Tomans (IRT) unless specified otherwise.
    
    Assets to find:
    1. US Dollar (دلار آمریکا)
    2. Euro (یورو)
    3. UAE Dirham (درهم امارات)
    4. Gold 18k Gram (طلای ۱۸ عیار)
    5. Emami Coin (سکه امامی)
    6. Half Coin (نیم سکه)
    7. Bitcoin (بیت‌کوین) in USD
    
    INSTRUCTIONS:
    - Use the googleSearch tool to get the real-time data.
    - Calculate a mock 'changePercent' based on recent news if exact data isn't available (between -2.0 and +2.0).
    - **CRITICAL**: For 'history', generate an array of 7 objects ({ "date": "DayName", "price": number }) representing the price trend over the last 7 days. The last price in history should match the current price. Ensure the numbers are realistic numbers based on the current price.
    - Format the output EXACTLY as a JSON code block.
    
    The JSON should have this structure:
    {
      "items": [
        {
          "id": "usd",
          "name": "دلار آمریکا",
          "englishName": "US Dollar",
          "price": "60,000",
          "unit": "تومان",
          "changePercent": 0.5,
          "trend": "up",
          "lastUpdated": "HH:MM",
          "history": [
             {"date": "شنبه", "price": 59000},
             {"date": "یکشنبه", "price": 59500},
             ...
             {"date": "امروز", "price": 60000}
          ]
        },
        ...
      ],
      "marketStatus": "A detailed Persian summary (2-3 sentences) analyzing the market trends, key drivers (political/economic news), and overall sentiment based on the search results."
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    
    // Extract JSON from Markdown code block
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```([\s\S]*?)```/);
    
    let parsedData: any = { items: [], marketStatus: "وضعیت بازار به روز شد" };

    if (jsonMatch && jsonMatch[1]) {
      try {
        parsedData = JSON.parse(jsonMatch[1]);
      } catch (e) {
        console.warn("JSON Parse Error (Match):", e);
      }
    } else {
      try {
         parsedData = JSON.parse(text);
      } catch (e) {
        console.warn("JSON Parse Error (Direct):", e);
      }
    }

    // Sanitize Items to prevent crashes
    const sanitizedItems: MarketItem[] = (parsedData.items || []).map((item: any) => ({
      ...item,
      id: String(item.id || Math.random()),
      name: String(item.name || "نامشخص"),
      englishName: String(item.englishName || "Unknown"),
      // Ensure price is a string for UI consistency
      price: typeof item.price === 'number' ? item.price.toLocaleString() : String(item.price || "0"),
      unit: String(item.unit || ""),
      changePercent: Number(item.changePercent || 0),
      trend: item.trend === 'up' || item.trend === 'down' ? item.trend : 'neutral',
      lastUpdated: String(item.lastUpdated || "--:--"),
      // Ensure history is a valid array of objects
      history: Array.isArray(item.history) ? item.history.map((h: any) => ({
        date: String(h.date || ""),
        price: Number(h.price || 0)
      })) : []
    }));

    // Extract grounding metadata for sources
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = chunks
      .filter((c: any) => c.web?.uri && c.web?.title)
      .map((c: any) => ({ title: c.web.title, uri: c.web.uri }));

    return {
      items: sanitizedItems,
      marketStatus: String(parsedData.marketStatus || "داده‌ها به روز شدند"),
      sources: sources.slice(0, 3) // Top 3 sources
    };

  } catch (error) {
    console.error("Error fetching market data:", error);
    // Return empty safe structure instead of throwing to prevent full app crash
    return {
      items: [],
      marketStatus: "خطا در دریافت اطلاعات",
      sources: []
    };
  }
};